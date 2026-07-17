"use client";

import { useState } from "react";
import type { AnalyzeResponse } from "@/types";

/* ─── Icons (inline SVG) ─────────────────────────────────────────── */
const IconGrid = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);
const IconRepo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);
const IconChat = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);
const IconArch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
  </svg>
);
const IconSettings = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);
const IconSearch = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
  </svg>
);
const IconSparkle = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3c-1 3-4 4-5 5 1 1 4 2 5 5 1-3 4-4 5-5-1-1-4-2-5-5z"/><path d="M5 12c-.67 2-2 3-3 3 1 0 2.33 1 3 3 .67-2 2-3 3-3-1 0-2.33-1-3-3z"/>
  </svg>
);
const IconFolder = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
  </svg>
);
const IconFile = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><polyline points="14 2 14 8 20 8"/>
  </svg>
);
const IconLink = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
);
const IconSend = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>
  </svg>
);
const IconStar = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const IconBell = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
  </svg>
);
const IconImage = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
  </svg>
);
const IconHistory = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>
  </svg>
);
const IconCloud = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/>
    <path d="M12 13v4M10 15l2-2 2 2"/>
  </svg>
);
const IconUser = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
  </svg>
);
const IconBot = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>
  </svg>
);

/* ─── Tree helpers ───────────────────────────────────────────────── */
function buildTree(items: { path: string; type: string }[]) {
  const roots: TreeNode[] = [];
  const map: Record<string, TreeNode> = {};

  for (const item of items) {
    const parts = item.path.split("/");
    let current = roots;
    let fullPath = "";
    for (let i = 0; i < parts.length; i++) {
      fullPath = parts.slice(0, i + 1).join("/");
      if (!map[fullPath]) {
        const node: TreeNode = {
          name: parts[i],
          type: i === parts.length - 1 ? item.type : "tree",
          children: [],
          path: fullPath,
        };
        map[fullPath] = node;
        current.push(node);
      }
      current = map[fullPath].children;
    }
  }
  return roots;
}

interface TreeNode {
  name: string;
  type: string;
  children: TreeNode[];
  path: string;
}

function TreeView({ nodes, depth = 0 }: { nodes: TreeNode[]; depth?: number }) {
  return (
    <ul className="space-y-0.5">
      {nodes.slice(0, depth === 0 ? 12 : 6).map((node) => (
        <li key={node.path}>
          <div
            className="flex items-center gap-1.5 py-0.5 px-1 rounded hover:bg-white/5 cursor-pointer text-xs transition-colors"
            style={{ paddingLeft: `${depth * 12 + 4}px` }}
          >
            {node.type === "tree" ? (
              <span className="text-amber-400/80"><IconFolder /></span>
            ) : (
              <span className="text-sky-400/70"><IconFile /></span>
            )}
            <span className={node.type === "tree" ? "text-zinc-300" : "text-zinc-400"}>
              {node.name}
            </span>
          </div>
          {node.type === "tree" && node.children.length > 0 && (
            <TreeView nodes={node.children} depth={depth + 1} />
          )}
        </li>
      ))}
      {nodes.length > (depth === 0 ? 12 : 6) && (
        <li className="text-zinc-600 text-xs" style={{ paddingLeft: `${depth * 12 + 4}px` }}>
          +{nodes.length - (depth === 0 ? 12 : 6)} más...
        </li>
      )}
    </ul>
  );
}

/* ─── Language color map ────────────────────────────────────────── */
const LANG_COLORS: Record<string, string> = {
  TypeScript: "bg-blue-500", JavaScript: "bg-yellow-400", Python: "bg-green-500",
  Rust: "bg-orange-500", Go: "bg-cyan-400", Java: "bg-red-500",
  "C++": "bg-pink-500", C: "bg-gray-400", Ruby: "bg-rose-500",
  Swift: "bg-orange-400", Kotlin: "bg-purple-500", Dart: "bg-sky-400",
  HTML: "bg-orange-600", CSS: "bg-blue-400", Shell: "bg-green-400",
  Dockerfile: "bg-cyan-600", Vue: "bg-emerald-500", Svelte: "bg-orange-500",
};

/* ─── Chat messages ─────────────────────────────────────────────── */
interface ChatMsg { role: "bot" | "user"; text: string }

/* ─── Main component ────────────────────────────────────────────── */
export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AnalyzeResponse | null>(null);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [chatInput, setChatInput] = useState("");
  const [chatMsgs, setChatMsgs] = useState<ChatMsg[]>([
    { role: "bot", text: "¡Hola! Analiza un repositorio de GitHub y te ayudo a entender su estructura, stack tecnológico y arquitectura." },
  ]);

  async function handleAnalyze() {
    if (!url.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);
    setChatMsgs([{ role: "bot", text: "Analizando el repositorio... dame un momento." }]);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = await res.json();
      if (!res.ok) { setError(json.error ?? "Error desconocido"); return; }
      setData(json);
      const langs = Object.keys(json.languages).slice(0, 3).join(", ");
      setChatMsgs([
        { role: "bot", text: `Repositorio **${json.metadata.fullName}** analizado correctamente. Tiene ${json.tree.length} archivos y el stack principal incluye: ${langs || "desconocido"}. ¿Qué quieres saber?` },
      ]);
    } catch {
      setError("No se pudo conectar con el servidor");
    } finally {
      setLoading(false);
    }
  }

  function handleSendChat() {
    if (!chatInput.trim()) return;
    const q = chatInput.trim();
    setChatMsgs((prev) => [...prev, { role: "user", text: q }]);
    setChatInput("");
    setTimeout(() => {
      setChatMsgs((prev) => [
        ...prev,
        { role: "bot", text: data ? `Basándome en **${data.metadata.fullName}**: ${q.includes("README") ? (data.readme ?? "No tiene README.") : "Analiza el árbol de archivos o los lenguajes para más detalles."}` : "Primero analiza un repositorio para poder responder preguntas sobre él." },
      ]);
    }, 600);
  }

  const navItems = [
    { label: "Dashboard", icon: <IconGrid /> },
    { label: "Repository", icon: <IconRepo /> },
    { label: "AI Chat", icon: <IconChat /> },
    { label: "Architecture", icon: <IconArch /> },
    { label: "Settings", icon: <IconSettings /> },
  ];

  const treeNodes = data ? buildTree(data.tree) : [];
  const topLangs = data ? Object.entries(data.languages).sort((a, b) => b[1] - a[1]).slice(0, 5) : [];
  const totalBytes = topLangs.reduce((s, [, v]) => s + v, 0);

  return (
    <div className="flex h-screen bg-zinc-950 text-white overflow-hidden font-sans">

      {/* ── Sidebar ── */}
      <aside className="w-52 flex-shrink-0 bg-zinc-900 border-r border-white/5 flex flex-col">
        {/* Brand */}
        <div className="px-4 pt-5 pb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-xs font-bold">L</div>
            <div>
              <p className="text-sm font-semibold text-white leading-tight">LensDevAI</p>
              <p className="text-[10px] text-zinc-500">Enterprise Workspace</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-3 space-y-0.5">
          {navItems.map(({ label, icon }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                activeNav === label
                  ? "bg-indigo-600/20 text-indigo-400 font-medium"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
              }`}
            >
              {icon}
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
            <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold">U</div>
            <div>
              <p className="text-xs text-zinc-300">Profile</p>
              <p className="text-[10px] text-zinc-600">Support</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <header className="h-12 flex-shrink-0 flex items-center px-5 gap-4 bg-zinc-900/60 border-b border-white/5 backdrop-blur-sm">
          <span className="text-sm font-semibold text-zinc-200 mr-2">LensDevAI</span>
          <div className="flex items-center gap-1.5 flex-1 max-w-xs bg-zinc-800/80 border border-white/5 rounded-lg px-3 py-1.5 text-zinc-400">
            <IconSearch />
            <input
              type="text"
              placeholder="Search codebase..."
              className="bg-transparent text-xs flex-1 outline-none placeholder-zinc-600"
            />
          </div>
          <div className="flex items-center gap-5 ml-auto">
            {["Main", "Branches", "History"].map((t) => (
              <button key={t} className={`text-xs ${t === "Main" ? "text-white border-b border-indigo-500 pb-0.5" : "text-zinc-500 hover:text-zinc-300"}`}>{t}</button>
            ))}
            <div className="flex items-center gap-3 text-zinc-500">
              <button className="hover:text-zinc-300 transition-colors"><IconBell /></button>
              <button className="hover:text-zinc-300 transition-colors"><IconImage /></button>
              <button className="hover:text-zinc-300 transition-colors"><IconHistory /></button>
              <div className="w-7 h-7 rounded-full bg-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-300">U</div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex flex-col">

          {/* ── Project Insights banner ── */}
          <div className="flex-shrink-0 mx-4 mt-4 rounded-xl bg-zinc-800/60 border border-white/5 p-4 flex gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-indigo-400"><IconSparkle /></span>
                <h2 className="text-sm font-semibold text-zinc-100">Project Insights</h2>
              </div>
              {data ? (
                <>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    <span className="text-zinc-200 font-medium">{data.metadata.fullName}</span> — {data.metadata.description ?? "Sin descripción."}{" "}
                    Stack detectado: {topLangs.map(([l]) => l).join(", ") || "desconocido"}.
                    {data.treeTruncated ? " El árbol de archivos es muy grande y fue truncado." : ""}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="flex items-center gap-1 text-[10px] bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full">
                      ⚡ Build Passing
                    </span>
                    <span className="flex items-center gap-1 text-[10px] bg-zinc-700/60 text-zinc-400 border border-white/5 px-2 py-0.5 rounded-full">
                      ⭐ {data.metadata.stars.toLocaleString()} stars
                    </span>
                  </div>
                </>
              ) : (
                <p className="text-xs text-zinc-500 leading-relaxed">
                  Conecta un repositorio de GitHub para obtener insights de tu proyecto, análisis de arquitectura, detección de stack y más.
                </p>
              )}
            </div>
            {data && (
              <div className="w-56 flex-shrink-0 bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span className="text-indigo-400 text-[10px] font-semibold uppercase tracking-wider">✦ AI Summary</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {data.readme
                    ? data.readme.slice(0, 120).replace(/[#\n]/g, " ").trim() + "..."
                    : `${data.metadata.fullName} tiene ${data.tree.length} archivos en ${topLangs.length} lenguajes.`}
                </p>
              </div>
            )}
          </div>

          {/* ── Three-column grid ── */}
          <div className="flex-1 grid grid-cols-[220px_1fr_260px] gap-3 p-4 pt-3 min-h-0 overflow-hidden">

            {/* Col 1: File Explorer */}
            <div className="bg-zinc-900/60 border border-white/5 rounded-xl flex flex-col overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/5">
                <span className="text-xs font-medium text-zinc-300">File Explorer</span>
                <div className="flex items-center gap-1.5 text-zinc-600">
                  <button className="hover:text-zinc-400 transition-colors">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/></svg>
                  </button>
                  <button className="hover:text-zinc-400 transition-colors">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 2H3v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V2z"/><path d="M7 2v4M17 2v4M3 10h18"/></svg>
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
                {loading ? (
                  <div className="space-y-2 p-2">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div key={i} className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: `${60 + (i % 3) * 15}%` }} />
                    ))}
                  </div>
                ) : data ? (
                  <TreeView nodes={treeNodes} />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center p-4 gap-2">
                    <span className="text-zinc-700"><IconFolder /></span>
                    <p className="text-[10px] text-zinc-600">Analiza un repo para ver su estructura</p>
                  </div>
                )}
              </div>
            </div>

            {/* Col 2: Main content */}
            <div className="flex flex-col gap-3 min-h-0 overflow-hidden">
              {/* Repository Source */}
              <div className="bg-zinc-900/60 border border-white/5 rounded-xl p-4">
                <h3 className="text-xs font-medium text-zinc-300 mb-3">Repository Source</h3>
                {!data && !loading ? (
                  <div className="border-2 border-dashed border-white/10 rounded-lg p-6 flex flex-col items-center gap-3 mb-3 hover:border-indigo-500/30 transition-colors">
                    <span className="text-zinc-600"><IconCloud /></span>
                    <div className="text-center">
                      <p className="text-xs font-medium text-zinc-300">Drag & Drop Repository ZIP</p>
                      <p className="text-[10px] text-zinc-600 mt-0.5">or click to browse your local files</p>
                    </div>
                  </div>
                ) : data ? (
                  <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 mb-3">
                    <p className="text-xs text-indigo-300 font-medium">{data.metadata.url}</p>
                    <p className="text-[10px] text-zinc-500 mt-0.5">{data.metadata.fullName} · {data.tree.length} archivos</p>
                  </div>
                ) : null}
                <div className="flex gap-2">
                  <div className="flex-1 flex items-center gap-2 bg-zinc-800/80 border border-white/5 rounded-lg px-3 py-2">
                    <span className="text-zinc-500 flex-shrink-0"><IconLink /></span>
                    <input
                      id="repo-url-input"
                      type="text"
                      placeholder="https://github.com/organization/repo"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                      className="bg-transparent text-xs flex-1 outline-none text-zinc-200 placeholder-zinc-600"
                    />
                  </div>
                  <button
                    id="analyze-btn"
                    onClick={handleAnalyze}
                    disabled={loading || !url.trim()}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium rounded-lg transition-colors"
                  >
                    {loading ? (
                      <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                      </svg>
                    ) : null}
                    {loading ? "Analyzing..." : "Analyze →"}
                  </button>
                </div>
                {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
              </div>

              {/* Detected Stack */}
              <div className="bg-zinc-900/60 border border-white/5 rounded-xl p-4 flex-shrink-0">
                <h3 className="text-xs font-medium text-zinc-300 mb-3">Detected Stack</h3>
                {loading ? (
                  <div className="flex gap-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="h-10 w-20 bg-zinc-800 rounded-lg animate-pulse" />
                    ))}
                  </div>
                ) : topLangs.length > 0 ? (
                  <div className="space-y-2.5">
                    {topLangs.map(([lang, bytes]) => {
                      const pct = Math.round((bytes / totalBytes) * 100);
                      const color = LANG_COLORS[lang] ?? "bg-zinc-500";
                      return (
                        <div key={lang} className="flex items-center gap-3">
                          <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${color}`} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-xs text-zinc-300">{lang}</span>
                              <span className="text-[10px] text-zinc-500">{pct}%</span>
                            </div>
                            <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    {["TypeScript", "Python", "Docker", "Go"].map((l) => (
                      <div key={l} className="flex flex-col items-center gap-1.5 bg-zinc-800/60 border border-white/5 rounded-lg px-3 py-2 min-w-0">
                        <div className={`w-2 h-2 rounded-full ${LANG_COLORS[l] ?? "bg-zinc-500"}`} />
                        <span className="text-[10px] text-zinc-500">{l}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* System Architecture (README preview) */}
              <div className="flex-1 bg-zinc-900/60 border border-white/5 rounded-xl flex flex-col overflow-hidden min-h-0">
                <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 flex-shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-zinc-500"><IconArch /></span>
                    <h3 className="text-xs font-medium text-zinc-300">
                      {data ? "README" : "System Architecture"}
                    </h3>
                  </div>
                  <button className="text-zinc-600 hover:text-zinc-400">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 scrollbar-thin">
                  {loading ? (
                    <div className="space-y-2">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: `${50 + (i % 4) * 12}%` }} />
                      ))}
                    </div>
                  ) : data?.readme ? (
                    <pre className="text-[11px] text-zinc-400 leading-relaxed whitespace-pre-wrap font-mono">
                      {data.readme.slice(0, 1500)}{data.readme.length > 1500 ? "\n\n..." : ""}
                    </pre>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full gap-3 text-center">
                      <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-600">
                        <IconArch />
                      </div>
                      <p className="text-xs text-zinc-600">La arquitectura del sistema aparecerá aquí tras analizar el repositorio</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Col 3: AI Chat */}
            <div className="bg-zinc-900/60 border border-white/5 rounded-xl flex flex-col overflow-hidden">
              <div className="px-4 py-3 border-b border-white/5 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center">
                    <IconBot />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-zinc-200">Devlens</p>
                    <p className="text-[10px] text-zinc-500">Assistant</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin">
                {chatMsgs.map((msg, i) => (
                  <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs ${
                      msg.role === "bot" ? "bg-indigo-600" : "bg-zinc-700"
                    }`}>
                      {msg.role === "bot" ? <IconBot /> : <IconUser />}
                    </div>
                    <div className={`rounded-xl px-3 py-2 max-w-[85%] text-[11px] leading-relaxed ${
                      msg.role === "bot"
                        ? "bg-zinc-800 text-zinc-300"
                        : "bg-indigo-600 text-white"
                    }`}>
                      {msg.text.replace(/\*\*(.*?)\*\*/g, "$1")}
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-3 border-t border-white/5 flex-shrink-0">
                <div className="flex gap-2">
                  <input
                    id="chat-input"
                    type="text"
                    placeholder="Ask about the repository..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendChat()}
                    className="flex-1 bg-zinc-800/80 border border-white/5 rounded-lg px-3 py-2 text-xs text-zinc-200 placeholder-zinc-600 outline-none focus:border-indigo-500/50 transition-colors"
                  />
                  <button
                    id="chat-send-btn"
                    onClick={handleSendChat}
                    disabled={!chatInput.trim()}
                    className="w-8 h-8 flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors text-white"
                  >
                    <IconSend />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}