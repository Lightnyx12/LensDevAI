"use client";

import { useEffect, useRef, useState } from "react";
import { IconBot, IconUser, IconSend } from "@/components/icons";
import type { AnalyzeResponse } from "@/types";

export interface ChatMsg {
  role: "bot" | "user";
  text: string;
}

interface AiChatSidebarProps {
  open: boolean;
  onClose: () => void;
  repoData: AnalyzeResponse | null;
}

// Minimal markdown renderer: bold, inline code, code blocks, line breaks
function renderMarkdown(text: string) {
  const lines = text.split("\n");
  const result: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      result.push(
        <pre key={i} className="bg-zinc-950 border border-white/8 rounded-lg p-2.5 my-2 overflow-x-auto">
          <code className={`text-[11px] text-emerald-300 font-mono language-${lang}`}>
            {codeLines.join("\n")}
          </code>
        </pre>
      );
      i++;
      continue;
    }

    // Inline parsing for bold and code
    const inlineParsed = parseInline(line);
    if (line === "") {
      result.push(<div key={i} className="h-1.5" />);
    } else {
      result.push(<span key={i} className="block">{inlineParsed}</span>);
    }
    i++;
  }

  return result;
}

function parseInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    const m = match[0];
    if (m.startsWith("`")) {
      parts.push(
        <code key={match.index} className="bg-zinc-700/60 text-emerald-300 px-1 py-0.5 rounded text-[10px] font-mono">
          {m.slice(1, -1)}
        </code>
      );
    } else {
      parts.push(<strong key={match.index} className="text-white font-semibold">{m.slice(2, -2)}</strong>);
    }
    lastIdx = match.index + m.length;
  }

  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }

  return parts;
}

export function AiChatSidebar({ open, onClose, repoData }: AiChatSidebarProps) {
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "bot", text: "¡Hola! Analiza un repositorio de GitHub y te ayudo a entender su estructura, stack tecnológico y arquitectura." },
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isStreaming]);

  // Focus input when opened
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  // When repo data changes, add a context message
  useEffect(() => {
    if (repoData) {
      const langs = Object.keys(repoData.languages).slice(0, 3).join(", ");
      setMessages([{
        role: "bot",
        text: `Repositorio **${repoData.metadata.fullName}** listo. ${repoData.tree.length} archivos detectados. Stack principal: **${langs || "desconocido"}**. ¿Qué quieres saber?`,
      }]);
    }
  }, [repoData]);

  async function handleSend() {
    const q = input.trim();
    if (!q || isStreaming) return;

    setInput("");
    const userMsg: ChatMsg = { role: "user", text: q };
    setMessages(prev => [...prev, userMsg]);
    setIsStreaming(true);

    // Build history for API (last 10 messages)
    const history = [...messages, userMsg].slice(-10).map(m => ({
      role: m.role === "bot" ? "assistant" as const : "user" as const,
      content: m.text,
    }));

    // Build repo context
    const repoContext = repoData ? {
      fullName: repoData.metadata.fullName,
      description: repoData.metadata.description ?? "",
      stars: repoData.metadata.stars,
      forks: 0,
      languages: repoData.languages,
      fileCount: repoData.tree.length,
      readme: repoData.readme,
      tree: repoData.tree.map(t => t.path),
    } : undefined;

    const abort = new AbortController();
    abortRef.current = abort;

    // Add empty bot message to stream into
    setMessages(prev => [...prev, { role: "bot", text: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, repoContext }),
        signal: abort.signal,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: `Error ${res.status}` }));
        setMessages(prev => [
          ...prev.slice(0, -1),
          { role: "bot", text: `⚠️ ${err.error ?? "Error desconocido"}` },
        ]);
        return;
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      if (!reader) throw new Error("No stream");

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
            if (delta) {
              setMessages(prev => {
                const updated = [...prev];
                updated[updated.length - 1] = {
                  role: "bot",
                  text: updated[updated.length - 1].text + delta,
                };
                return updated;
              });
            }
          } catch {
            // skip malformed SSE lines
          }
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") return;
      setMessages(prev => [
        ...prev.slice(0, -1),
        { role: "bot", text: "⚠️ No se pudo conectar con el servidor." },
      ]);
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }

  function handleStop() {
    abortRef.current?.abort();
    setIsStreaming(false);
  }

  return (
    <aside
      className={`fixed top-0 right-0 h-full z-50 flex flex-col
        w-[360px] bg-zinc-900 border-l border-white/10
        shadow-2xl shadow-black/60
        transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/8 flex-shrink-0 bg-zinc-900/95 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25">
            <IconBot />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Asistente IA</p>
            <div className="flex items-center gap-1.5">
              <span className={`w-1.5 h-1.5 rounded-full ${isStreaming ? "bg-amber-400 animate-pulse" : "bg-emerald-400 animate-pulse"}`} />
              <p className="text-[10px] text-zinc-400">{isStreaming ? "Escribiendo..." : "Online"}</p>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:bg-white/8 transition-colors"
          aria-label="Cerrar chat"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            style={{ animation: "fadeSlideUp 0.18s ease-out forwards", opacity: 0 }}
          >
            <div
              className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs shadow-md ${
                msg.role === "bot"
                  ? "bg-gradient-to-br from-indigo-500 to-violet-600 shadow-indigo-500/20"
                  : "bg-zinc-700"
              }`}
            >
              {msg.role === "bot" ? <IconBot /> : <IconUser />}
            </div>
            <div
              className={`rounded-2xl px-3.5 py-2.5 max-w-[84%] text-[12px] leading-relaxed ${
                msg.role === "bot"
                  ? "bg-zinc-800/90 text-zinc-300 rounded-tl-sm border border-white/5"
                  : "bg-gradient-to-br from-indigo-600 to-indigo-500 text-white rounded-tr-sm shadow-lg shadow-indigo-500/20"
              }`}
            >
              {msg.role === "bot" ? (
                <>{renderMarkdown(msg.text)}{i === messages.length - 1 && isStreaming && (
                  <span className="inline-block w-1.5 h-3.5 bg-indigo-400 ml-0.5 animate-pulse rounded-sm align-middle" />
                )}</>
              ) : (
                msg.text
              )}
            </div>
          </div>
        ))}

        {/* Typing indicator (before first token) */}
        {isStreaming && messages[messages.length - 1]?.text === "" && (
          <div className="flex gap-2.5">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex-shrink-0 flex items-center justify-center">
              <IconBot />
            </div>
            <div className="bg-zinc-800/90 border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/8 flex-shrink-0 bg-zinc-900/95 backdrop-blur-md">
        <div className="flex gap-2 items-center bg-zinc-800/80 border border-white/8 rounded-xl px-3 py-2 focus-within:border-indigo-500/60 transition-colors">
          <input
            ref={inputRef}
            id="ai-sidebar-input"
            type="text"
            placeholder={repoData ? "Pregunta sobre el repositorio..." : "Primero analiza un repositorio..."}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            disabled={isStreaming}
            className="flex-1 bg-transparent text-xs text-zinc-200 placeholder-zinc-600 outline-none disabled:opacity-50"
          />
          {isStreaming ? (
            <button
              onClick={handleStop}
              className="w-7 h-7 flex items-center justify-center bg-red-600/80 hover:bg-red-500 rounded-lg transition-all active:scale-95 text-white flex-shrink-0"
              title="Detener respuesta"
            >
              <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor">
                <rect width="8" height="8" rx="1" />
              </svg>
            </button>
          ) : (
            <button
              id="ai-sidebar-send-btn"
              onClick={handleSend}
              disabled={!input.trim()}
              className="w-7 h-7 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg transition-all active:scale-95 text-white flex-shrink-0"
            >
              <IconSend />
            </button>
          )}
        </div>
        <p className="text-center text-[10px] text-zinc-600 mt-2">
          Presiona <kbd className="px-1 py-0.5 rounded bg-zinc-800 text-zinc-500 text-[9px]">Enter</kbd> para enviar · <kbd className="px-1 py-0.5 rounded bg-zinc-800 text-zinc-500 text-[9px]">Esc</kbd> para cerrar
        </p>
      </div>
    </aside>
  );
}
