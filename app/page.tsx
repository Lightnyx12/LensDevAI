"use client";

import { useState } from "react";
import type { AnalyzeResponse } from "@/types";

import { Sidebar } from "@/components/ui/Sidebar";
import { TopBar } from "@/components/ui/TopBar";
import { ProjectInsightsBanner } from "@/components/ui/ProjectInsightsBanner";
import { FileExplorer } from "@/components/ui/FileExplorer";
import { DetectedStack } from "@/components/ui/DetectedStack";
import { ReadmePanel } from "@/components/ui/ReadmePanel";
import { ArchitecturePanel } from "@/components/ui/ArchitecturePanel";
import { AiChatSidebar } from "@/components/ui/AiChatSidebar";
import { buildTree } from "@/lib/treeUtils";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AnalyzeResponse | null>(null);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [aiChatOpen, setAiChatOpen] = useState(false);

  async function handleAnalyze() {
    if (!url.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = await res.json();
      if (!res.ok) { setError(json.error ?? "Error desconocido"); return; }
      setData(json);
    } catch {
      setError("No se pudo conectar con el servidor");
    } finally {
      setLoading(false);
    }
  }

  const treeNodes = data ? buildTree(data.tree) : [];
  const topLangs = data ? Object.entries(data.languages).sort((a, b) => b[1] - a[1]).slice(0, 5) : [];
  const totalBytes = topLangs.reduce((s, [, v]) => s + v, 0);

  return (
    <div className="flex h-screen bg-zinc-950 text-white overflow-hidden font-sans">

      <Sidebar
        activeNav={activeNav}
        onNavChange={(label) => {
          if (label === "Chat") {
            setAiChatOpen(true);
          } else {
            setActiveNav(label);
          }
        }}
      />

      {/* AI Chat Secondary Sidebar */}
      <AiChatSidebar
        open={aiChatOpen}
        onClose={() => setAiChatOpen(false)}
        repoData={data}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          url={url}
          loading={loading}
          error={error}
          onUrlChange={setUrl}
          onAnalyze={handleAnalyze}
        />

        <div className="flex-1 overflow-hidden flex flex-col">
          <ProjectInsightsBanner data={data} topLangs={topLangs} />

          <div className="flex-1 grid grid-cols-[220px_1fr] gap-3 p-4 pt-3 min-h-0 overflow-hidden">

            <FileExplorer
              loading={loading}
              treeNodes={treeNodes}
              hasData={!!data}
            />

            {/* Center column */}
            <div className="flex flex-col gap-3 min-h-0 overflow-hidden">
              {activeNav === "Arquitectura" ? (
                <ArchitecturePanel loading={loading} data={data} />
              ) : (
                <>
                  <DetectedStack
                    loading={loading}
                    topLangs={topLangs}
                    totalBytes={totalBytes}
                  />
                  <ReadmePanel loading={loading} data={data} />
                </>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
