import { IconLink, IconCloud } from "@/components/icons";
import type { AnalyzeResponse } from "@/types";

interface RepositorySourceProps {
  url: string;
  loading: boolean;
  error: string | null;
  data: AnalyzeResponse | null;
  onUrlChange: (value: string) => void;
  onAnalyze: () => void;
}

export function RepositorySource({
  url, loading, error, data, onUrlChange, onAnalyze,
}: RepositorySourceProps) {
  return (
    <div className="bg-zinc-900/60 border border-white/5 rounded-xl p-4">
      <h3 className="text-xs font-medium text-zinc-300 mb-3">Repository Source</h3>

      {!data && !loading ? (
        <div className="border-2 border-dashed border-white/10 rounded-lg p-6 flex flex-col items-center gap-3 mb-3 hover:border-indigo-500/30 transition-colors">
          <span className="text-zinc-600"><IconCloud /></span>
          <div className="text-center">
            <p className="text-xs font-medium text-zinc-300">Drag &amp; Drop Repository ZIP</p>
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
            onChange={(e) => onUrlChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onAnalyze()}
            className="bg-transparent text-xs flex-1 outline-none text-zinc-200 placeholder-zinc-600"
          />
        </div>
        <button
          id="analyze-btn"
          onClick={onAnalyze}
          disabled={loading || !url.trim()}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium rounded-lg transition-colors"
        >
          {loading && (
            <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
          )}
          {loading ? "Analyzing..." : "Analyze →"}
        </button>
      </div>

      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
    </div>
  );
}
