import { IconFolder } from "@/components/icons";
import { TreeView } from "@/components/tree/TreeView";
import type { TreeNode } from "@/lib/treeUtils";

interface FileExplorerProps {
  loading: boolean;
  treeNodes: TreeNode[];
  hasData: boolean;
}

export function FileExplorer({ loading, treeNodes, hasData }: FileExplorerProps) {
  return (
    <div className="bg-zinc-900/60 border border-white/5 rounded-xl flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-white/5">
        <span className="text-xs font-medium text-zinc-300">File Explorer</span>
        <div className="flex items-center gap-1.5 text-zinc-600">
          <button className="hover:text-zinc-400 transition-colors">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>
            </svg>
          </button>
          <button className="hover:text-zinc-400 transition-colors">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 2H3v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V2z"/><path d="M7 2v4M17 2v4M3 10h18"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin">
        {loading ? (
          <div className="space-y-2 p-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-3 bg-zinc-800 rounded animate-pulse" style={{ width: `${60 + (i % 3) * 15}%` }} />
            ))}
          </div>
        ) : hasData ? (
          <TreeView nodes={treeNodes} />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-4 gap-2">
            <span className="text-zinc-700"><IconFolder /></span>
            <p className="text-[10px] text-zinc-600">Analiza un repo para ver su estructura</p>
          </div>
        )}
      </div>
    </div>
  );
}
