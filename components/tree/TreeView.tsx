import { IconFolder, IconFile } from "@/components/icons";
import type { TreeNode } from "@/lib/treeUtils";

interface TreeViewProps {
  nodes: TreeNode[];
  depth?: number;
}

export function TreeView({ nodes, depth = 0 }: TreeViewProps) {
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
