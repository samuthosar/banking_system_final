import { Menu, Bell } from "lucide-react";

interface TopBarProps {
  onMenuClick: () => void;
  title: string;
  subtitle?: string;
}

export function TopBar({ onMenuClick, title, subtitle }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.04] bg-dark-900/90 backdrop-blur-2xl">
      <div className="flex h-16 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 text-dark-300 hover:bg-white/5 hover:text-white lg:hidden transition-all"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div>
            <h2 className="text-lg font-bold text-white">{title}</h2>
            {subtitle && <p className="text-xs text-dark-300">{subtitle}</p>}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative rounded-xl bg-white/[0.04] p-2.5 text-dark-300 transition-all hover:bg-white/[0.08] hover:text-white border border-white/[0.06]">
            <Bell className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent-red text-[8px] font-bold text-white">
              2
            </span>
          </button>
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-3 py-2 border border-white/[0.06]">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary text-xs font-bold text-white">
              AB
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-white">Admin</p>
              <p className="text-[10px] text-dark-300">Apmosys Banking</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
