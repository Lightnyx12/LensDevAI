export interface TreeNode {
  name: string;
  type: string;
  children: TreeNode[];
  path: string;
}

export function buildTree(items: { path: string; type: string }[]): TreeNode[] {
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
