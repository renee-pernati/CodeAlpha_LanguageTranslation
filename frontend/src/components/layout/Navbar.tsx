import { NavLink } from "react-router-dom";
import { Languages, History, Heart, Keyboard } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/utils";
import { APP_NAME } from "@/constants";

interface NavbarProps {
  onShowShortcuts: () => void;
}

const NAV_LINKS = [
  { to: "/", label: "Translate", icon: Languages, end: true },
  { to: "/history", label: "History", icon: History, end: false },
  { to: "/favorites", label: "Favorites", icon: Heart, end: false },
];

export function Navbar({ onShowShortcuts }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/10 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-flow-gradient shadow-glow-flow">
            <Languages size={16} className="text-white" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">{APP_NAME}</span>
        </NavLink>

        <nav className="hidden items-center gap-1 rounded-full border border-border/10 bg-surface/[0.04] p-1 sm:flex">
          {NAV_LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  isActive ? "bg-flow-gradient text-white shadow-glow-flow" : "text-muted hover:text-text"
                )
              }
            >
              <Icon size={14} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onShowShortcuts}
            title="Keyboard shortcuts (Ctrl+/)"
            aria-label="Show keyboard shortcuts"
            className="icon-btn hidden sm:inline-flex"
          >
            <Keyboard size={16} />
          </button>
          <ThemeToggle />
        </div>
      </div>

      <nav className="flex items-center justify-around border-t border-border/10 px-2 py-2 sm:hidden">
        {NAV_LINKS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-[11px] font-medium transition-colors",
                isActive ? "text-flow-cyan" : "text-muted"
              )
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
