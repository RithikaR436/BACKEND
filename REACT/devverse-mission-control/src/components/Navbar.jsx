import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  CloseIcon,
  DashboardIcon,
  GridIcon,
  MenuIcon,
  PlanetIcon,
  TrophyIcon,
} from "./Icons";

const NAV_LINKS = [
  { to: "/", label: "Dashboard", icon: DashboardIcon, end: true },
  { to: "/missions", label: "Missions", icon: GridIcon },
  { to: "/achievements", label: "Badges", icon: TrophyIcon },
];

const Navbar = ({ totalXp, rank }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-violet-200/80 bg-white/80 backdrop-blur-xl shadow-[0_4px_24px_rgba(124,58,237,0.06)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] via-[#2563EB] to-[#06B6D4] shadow-[0_8px_20px_rgba(124,58,237,0.3)] group-hover:shadow-[0_10px_24px_rgba(236,72,153,0.32)] transition">
            <PlanetIcon className="w-5 h-5 text-white" />
          </div>
          <div className="leading-none">
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.14em] text-neon-gradient block">
              DEVVERSE
            </span>
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-slate-500 block mt-0.5">
              React Mission Control
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1.5 rounded-2xl border border-violet-200/80 bg-[#F5F3FF]/90 p-1 shadow-inner">
          {NAV_LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-xl px-4 py-1.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-white text-[#7C3AED] border border-violet-200 shadow-[0_4px_14px_rgba(124,58,237,0.14)]"
                    : "text-slate-600 hover:text-[#7C3AED] border border-transparent"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Rank & XP Pill */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-violet-200 bg-gradient-to-r from-violet-50 via-white to-cyan-50 px-3.5 py-1.5 shadow-[0_4px_14px_rgba(124,58,237,0.08)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
            <div className="leading-tight">
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#7C3AED] font-semibold">
                LVL {rank.level} · {rank.name}
              </p>
              <p className="text-[11px] font-bold text-[#2563EB]">{totalXp} XP</p>
            </div>
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="md:hidden rounded-xl border border-violet-200 bg-white p-2 text-slate-700 cursor-pointer shadow-sm"
        >
          {open ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-violet-200/80 bg-white/95 px-4 py-3 space-y-1.5 shadow-lg">
          {NAV_LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isActive
                    ? "bg-violet-50 text-[#7C3AED] border border-violet-200"
                    : "text-slate-600 hover:bg-violet-50/50"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
          <div className="mt-2 pt-2 border-t border-violet-100 flex items-center justify-between text-xs px-2">
            <span className="font-mono-tech text-[#7C3AED] font-semibold">
              LVL {rank.level} · {rank.name}
            </span>
            <span className="font-bold text-[#2563EB]">{totalXp} XP</span>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
