import { IconSearch, IconBell, IconImage, IconHistory } from "@/components/icons";

export function TopBar() {
  return (
    <header className="h-12 flex-shrink-0 flex items-center px-5 gap-4 bg-zinc-900/60 border-b border-white/5 backdrop-blur-sm">
      <span className="text-sm font-semibold text-zinc-200 mr-2">LensDevAI</span>

      {/* Search */}
      <div className="flex items-center gap-1.5 flex-1 max-w-xs bg-zinc-800/80 border border-white/5 rounded-lg px-3 py-1.5 text-zinc-400">
        <IconSearch />
        <input
          type="text"
          placeholder="Search codebase..."
          className="bg-transparent text-xs flex-1 outline-none placeholder-zinc-600"
        />
      </div>
    </header>
  );
}
