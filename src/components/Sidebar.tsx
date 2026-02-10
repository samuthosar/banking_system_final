import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UserPlus,
  Wallet,
  ArrowLeftRight,
  FileText,
  Hexagon,
  X,
} from "lucide-react";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/create-customer", icon: UserPlus, label: "Create Customer" },
  { to: "/create-account", icon: Wallet, label: "Create Account" },
  { to: "/transactions", icon: ArrowLeftRight, label: "Transactions" },
  { to: "/statement", icon: FileText, label: "Statement" },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-72 flex-col border-r border-white/[0.06] bg-dark-800/98 backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6 pb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-primary via-purple-500 to-accent-secondary shadow-lg shadow-accent-primary/20">
              <Hexagon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">Apmosys</h1>
              <p className="text-[10px] font-medium text-dark-300 uppercase tracking-widest">Banking System</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-dark-300 hover:text-white p-1">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-dark-400">
            Navigation
          </p>
          <div className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `group flex items-center gap-3.5 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-accent-primary/20 to-accent-primary/5 text-white shadow-lg shadow-accent-primary/5 border border-accent-primary/20"
                      : "text-dark-200 hover:text-white hover:bg-white/[0.04] border border-transparent"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`rounded-lg p-2 transition-all ${
                      isActive 
                        ? "bg-accent-primary/20" 
                        : "bg-white/[0.03] group-hover:bg-white/[0.06]"
                    }`}>
                      <item.icon className={`h-4 w-4 ${
                        isActive ? "text-accent-primary" : "text-dark-300 group-hover:text-white"
                      }`} />
                    </div>
                    {item.label}
                    {isActive && (
                      <div className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-primary shadow-lg shadow-accent-primary/50" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="border-t border-white/[0.04] p-5">
          <div className="rounded-xl bg-gradient-to-br from-accent-primary/10 to-accent-secondary/5 p-4 border border-accent-primary/10">
            <p className="text-xs font-semibold text-white">Apmosys Banking v2.0</p>
            <p className="text-[10px] text-dark-300 mt-1">Secure Digital Banking</p>
          </div>
        </div>
      </aside>
    </>
  );
}
