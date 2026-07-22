"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IconRefresh, IconAlertCircle, IconLoader } from "@/components/icons";
import type { AnalyzeResponse } from "@/types";

interface ArchitecturePanelProps {
  loading: boolean;
  data: AnalyzeResponse | null;
}

function extractMermaidCode(text: string) {
  const codeBlockRegex = /```(?:mermaid)?\s*([\s\S]*?)```/i;
  const match = codeBlockRegex.exec(text);
  if (match?.[1]) {
    return match[1].trim();
  }

  const trimmed = text.trim();
  if (/^(graph|sequenceDiagram|flowchart|stateDiagram|classDiagram|erDiagram|journey)/m.test(trimmed)) {
    return trimmed;
  }

  return "";
}

async function renderMermaidDiagram(container: HTMLDivElement, code: string) {
  if (!container || !code) return;
  const mermaidModule = await import("mermaid");
  const mermaid = mermaidModule.default ?? mermaidModule;
  mermaid.initialize({
    startOnLoad: false,
    theme: "dark",
    securityLevel: "loose",
  });

  const id = `mermaid-diagram-${Math.random().toString(36).slice(2)}`;
  const { svg } = await mermaid.render(id, code);
  
  // Remover restricciones estáticas de max-width inyectadas por Mermaid
  const cleanedSvg = svg.replace(/max-width:\s*[\d\.]+px;?/gi, "")
                        .replace(/style="[^"]*"/gi, (match) => match.replace(/max-width:[^;"]*;?/gi, ""));
  
  container.innerHTML = cleanedSvg;

  // Ajustar estilos del elemento SVG inyectado
  const svgEl = container.querySelector("svg");
  if (svgEl) {
    svgEl.style.maxWidth = "none";
    svgEl.style.width = "100%";
    svgEl.style.height = "auto";
    svgEl.style.minWidth = "600px"; // Asegura tamaño mínimo nítido
  }
}

export function ArchitecturePanel({ loading, data }: ArchitecturePanelProps) {
  const [diagramCode, setDiagramCode] = useState("");
  const [diagramError, setDiagramError] = useState<string | null>(null);
  const [diagramLoading, setDiagramLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // 👉 ESTADOS NATIVOS PARA ZOOM Y PAN (Sin dependencias)
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  const repoContext = useMemo(() => {
    if (!data) return undefined;
    return {
      fullName: data.metadata.fullName,
      description: data.metadata.description ?? "",
      stars: data.metadata.stars,
      forks: 0,
      languages: data.languages,
      fileCount: data.tree.length,
      readme: data.readme,
      tree: data.tree.map((item) => item.path),
    };
  }, [data]);

  useEffect(() => {
    if (data && !loading) {
      generateDiagram();
    }
  }, [data, loading]);

  useEffect(() => {
    if (diagramCode && containerRef.current) {
      setDiagramError(null);
      renderMermaidDiagram(containerRef.current, diagramCode).catch((err) => {
        console.error("Mermaid render error:", err);
        setDiagramError("No se pudo renderizar el diagrama Mermaid. Revisa el formato del código generado.");
      });
    }
  }, [diagramCode]);

  // 👉 LÓGICA DE ZOOM Y PAN
  const handleWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newScale = Math.min(Math.max(scale + delta, 0.3), 4); // Límites: 0.3x a 4x
    setScale(newScale);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartPos({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    setPosition({
      x: e.clientX - startPos.x,
      y: e.clientY - startPos.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const resetView = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  async function generateDiagram() {
    if (!repoContext) return;
    abortRef.current?.abort();
    setDiagramLoading(true);
    setDiagramError(null);
    setDiagramCode("");
    resetView(); // Resetear vista al generar uno nuevo

    const prompt = `Genera un diagrama Mermaid que represente la arquitectura del repositorio a partir de su estructura y metadatos. Usa los lenguajes, la estructura de carpetas y el README para crear un diagrama de alto nivel. Devuelve únicamente el bloque de código Mermaid dentro de triple backticks y no agregues texto adicional.`;

    const messages = [
      { role: "user" as const, content: prompt },
    ];

    const abort = new AbortController();
    abortRef.current = abort;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages, repoContext }),
        signal: abort.signal,
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({ error: `Error ${response.status}` }));
        throw new Error(errorBody.error ?? `Error ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No se recibió el stream de respuesta");

      const decoder = new TextDecoder();
      let buffer = "";
      let content = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const data = line.slice(6).trim();
          if (data === "[DONE]") break;
          try {
            const json = JSON.parse(data);
            const delta = json.choices?.[0]?.delta?.content ?? "";
            content += delta;
          } catch {
            // ignore malformed SSE chunks
          }
        }
      }

      const mermaidText = extractMermaidCode(content);
      if (!mermaidText) {
        throw new Error("No se encontró un bloque de código Mermaid válido en la respuesta.");
      }

      setDiagramCode(mermaidText);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Error desconocido";
      setDiagramError(`No se pudo generar el diagrama: ${message}`);
      console.error(error);
    } finally {
      setDiagramLoading(false);
      abortRef.current = null;
    }
  }

  return (
    <div className="h-full bg-zinc-900/60 border border-white/5 rounded-xl flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 flex-shrink-0 bg-zinc-950/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-indigo-600/15 text-indigo-300 flex items-center justify-center border border-indigo-500/10">
            <IconRefresh />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Arquitectura</p>
            <p className="text-xs text-zinc-500">Diagrama Mermaid generado con el contexto del repositorio</p>
          </div>
        </div>
        <button
          type="button"
          onClick={generateDiagram}
          disabled={!data || diagramLoading}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
        >
          {diagramLoading ? <IconLoader className="animate-spin" /> : <IconRefresh />}
          {diagramLoading ? "Regenerando" : "Regenerar diagrama"}
        </button>
      </div>

      <div className="flex-1 overflow-hidden p-4">
        {loading || (!data && !diagramCode) ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-zinc-500">
            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-zinc-800">
              <IconLoader className="animate-spin" />
            </div>
            <div>
              <p className="text-sm text-white">Cargando arquitectura...</p>
              <p className="text-xs text-zinc-500">Analiza un repositorio para generar el diagrama.</p>
            </div>
          </div>
        ) : diagramError ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center px-4">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-300 flex items-center justify-center">
              <IconAlertCircle />
            </div>
            <p className="text-sm text-white">{diagramError}</p>
            <p className="text-xs text-zinc-500">Intenta regenerar el diagrama o revisa el repositorio.</p>
          </div>
        ) : diagramCode ? (
          // 👉 CONTENEDOR CON ZOOM Y PAN NATIVO
          <div
            className="h-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/80 shadow-inner shadow-black/20 relative select-none"
            onWheel={handleWheel}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Controles flotantes */}
            <div className="absolute top-3 right-3 flex gap-1 z-10">
              <button
                onClick={() => setScale(s => Math.min(s + 0.2, 4))}
                className="p-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 border border-white/10 transition-colors"
                title="Acercar"
              >
                +
              </button>
              <button
                onClick={() => setScale(s => Math.max(s - 0.2, 0.3))}
                className="p-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 border border-white/10 transition-colors"
                title="Alejar"
              >
                -
              </button>
              <button
                onClick={resetView}
                className="p-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 border border-white/10 transition-colors"
                title="Restablecer vista"
              >
                ⟲
              </button>
            </div>

            {/* Área transformable */}
            <div
              className="w-full h-full flex items-center justify-center p-8"
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                transformOrigin: "center center",
                transition: isDragging ? 'none' : 'transform 0.1s ease-out',
                cursor: isDragging ? 'grabbing' : 'grab'
              }}
            >
              <div ref={containerRef} className="w-full flex justify-center items-center" />
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-zinc-500 px-4">
            <p className="text-sm text-white">No hay arquitectura generada todavía.</p>
            <p className="text-xs">Analiza un repositorio para crear el diagrama Mermaid.</p>
          </div>
        )}
      </div>
    </div>
  );
}