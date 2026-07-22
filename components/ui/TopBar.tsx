import { IconLink, IconSearch } from "@/components/icons";

interface TopBarProps {
  url: string;
  loading: boolean;
  error: string | null;
  onUrlChange: (value: string) => void;
  onAnalyze: () => void;
}

export function TopBar({ url, loading, error, onUrlChange, onAnalyze }: TopBarProps) {
  return (
    <header className="h-14 flex-shrink-0 flex items-center px-5 gap-3 bg-zinc-900/60 border-b border-white/5 backdrop-blur-sm">
      <span className="text-sm font-semibold text-zinc-200 flex-shrink-0 mr-1">LensDevAI</span>

      {/* Repository URL input — center */}
      <div className="flex-1 flex items-center gap-2 max-w-2xl">
        <div
          className={`flex-1 flex items-center gap-2 bg-zinc-800/80 border rounded-lg px-3 py-2 transition-colors ${
            error ? "border-red-500/50" : "border-white/5 focus-within:border-indigo-500/50"
          }`}
        >
          <span className="text-zinc-500 flex-shrink-0">
            <IconLink />
          </span>
          <input
            id="repo-url-input"
            type="text"
            placeholder="https://github.com/organization/repo"
            value={url}
            onChange={(e) => onUrlChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onAnalyze()}
            className="bg-transparent text-xs flex-1 outline-none text-zinc-200 placeholder-zinc-600"
          />
          {url && (
            <button
              onClick={() => onUrlChange("")}
              className="text-zinc-600 hover:text-zinc-400 transition-colors text-xs leading-none"
              aria-label="Clear URL"
            >
              ✕
            </button>
          )}
        </div>

        <button
          id="analyze-btn"
          onClick={onAnalyze}
          disabled={loading || !url.trim()}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium rounded-lg transition-colors flex-shrink-0 whitespace-nowrap"
        >
          {loading && (
            <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          )}
          {loading ? "Analyzing..." : "Analyze →"}
        </button>
      </div>

      {/* Error hint */}
      {error && (
        <span className="text-[10px] text-red-400 truncate max-w-[160px]" title={error}>
          ⚠ {error}
        </span>
      )}

      {/* Right spacer */}
      <div className="flex-1" />
    </header>
  );
}
