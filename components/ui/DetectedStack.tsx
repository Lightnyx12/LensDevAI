import { LANG_COLORS } from "@/lib/langColors";

interface DetectedStackProps {
  loading: boolean;
  topLangs: [string, number][];
  totalBytes: number;
}

export function DetectedStack({ loading, topLangs, totalBytes }: DetectedStackProps) {
  return (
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
  );
}
