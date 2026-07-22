import { IconSparkle } from "@/components/icons";
import type { AnalyzeResponse } from "@/types";

interface ProjectInsightsBannerProps {
  data: AnalyzeResponse | null;
  topLangs: [string, number][];
}

export function ProjectInsightsBanner({ data, topLangs }: ProjectInsightsBannerProps) {
  return (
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
  );
}
