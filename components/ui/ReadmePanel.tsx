import { IconArch } from "@/components/icons";
import type { AnalyzeResponse } from "@/types";

interface ReadmePanelProps {
  loading: boolean;
  data: AnalyzeResponse | null;
}

export function ReadmePanel({ loading, data }: ReadmePanelProps) {
  return (
    <div className="flex-1 bg-zinc-900/60 border border-white/5 rounded-xl flex flex-col overflow-hidden min-h-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="text-zinc-500"><IconArch /></span>
          <h3 className="text-xs font-medium text-zinc-300">
            {data ? "README" : "System Architecture"}
          </h3>
        </div>
        <button className="text-zinc-600 hover:text-zinc-400">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
          </svg>
        </button>
      </div>

      {/* Content */}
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
  );
}
