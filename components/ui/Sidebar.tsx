import {
  IconGrid, IconChat, IconArch,
} from "@/components/icons";

interface SidebarProps {
  activeNav: string;
  onNavChange: (label: string) => void;
}

const navItems = [
  { label: "Dashboard", icon: <IconGrid /> },
  { label: "AI Chat", icon: <IconChat /> },
  { label: "Architecture", icon: <IconArch /> },
];

export function Sidebar({ activeNav, onNavChange }: SidebarProps) {
  return (
    <aside className="w-52 flex-shrink-0 bg-zinc-900 border-r border-white/5 flex flex-col">
      {/* Brand */}
      <div className="px-4 pt-5 pb-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-xs font-bold">L</div>
          <div>
            <p className="text-sm font-semibold text-white leading-tight">LensDevAI</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5">
        {navItems.map(({ label, icon }) => (
          <button
            key={label}
            onClick={() => onNavChange(label)}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left ${activeNav === label
              ? "bg-indigo-600/20 text-indigo-400 font-medium"
              : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
              }`}
          >
            {icon}
            {label}
          </button>
        ))}
      </nav>


    </aside>
  );
}
