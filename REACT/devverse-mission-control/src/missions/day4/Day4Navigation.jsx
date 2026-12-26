import { useState } from "react";

const PageView = ({ label, detail, color }) => (
  <div className="rounded-xl border border-violet-200 bg-violet-50/45 p-8 text-center">
    <span
      className={`inline-block rounded-full px-3 py-1 text-[11px] font-mono-tech font-semibold uppercase tracking-widest border mb-3 ${color}`}
    >
      Active Route Output
    </span>
    <h3 className="font-display text-2xl font-bold text-slate-900">{label}</h3>
    <p className="text-sm text-slate-600 mt-2">{detail}</p>
  </div>
);

const ROUTE_CONFIG = {
  "/": {
    label: "Home",
    detail: "Default route ('/') rendering <Home /> component.",
    color: "bg-cyan-50 text-[#0891B2] border-cyan-200",
  },
  "/home": {
    label: "Home",
    detail:
      "Route '/home' — fixed! Original Approutes only declared '/' while Navbar linked to '/home'.",
    color: "bg-cyan-50 text-[#0891B2] border-cyan-200",
  },
  "/about": {
    label: "About",
    detail: "Rendered by <About /> via scoped client-side routing.",
    color: "bg-blue-50 text-[#2563EB] border-blue-200",
  },
  "/contact": {
    label: "Contact",
    detail: "Rendered by <Contact /> via scoped client-side routing.",
    color: "bg-violet-50 text-[#7C3AED] border-violet-200",
  },
  "/student": {
    label: "Student",
    detail: "Rendered by <Student /> via scoped client-side routing.",
    color: "bg-emerald-50 text-[#10B981] border-emerald-200",
  },
};

export const Day4RouterDemo = () => {
  const [pathname, setPathname] = useState("/");

  const navItems = [
    { to: "/home", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
    { to: "/student", label: "Student" },
  ];

  const currentView = ROUTE_CONFIG[pathname] || ROUTE_CONFIG["/"];

  return (
    <div className="space-y-4">
      {/* Simulated browser URL bar */}
      <div className="flex items-center gap-2 rounded-lg bg-slate-100 border border-violet-200 px-3 py-2 font-mono-tech text-xs">
        <span className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
        <span className="ml-2 text-slate-500">sandbox://portal</span>
        <span className="text-[#7C3AED] font-semibold">{pathname}</span>
      </div>

      {/* Original Navbar */}
      <nav className="bg-violet-100/80 border border-violet-200 flex flex-wrap justify-around gap-3 p-5 rounded-xl">
        {navItems.map((item) => {
          const isActive =
            pathname === item.to || (item.to === "/home" && pathname === "/");
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => setPathname(item.to)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-semibold shadow-md transition transform hover:-translate-y-0.5 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-violet-500/25"
                  : "bg-white text-slate-800 hover:text-[#7C3AED] border border-violet-200"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Active Route View */}
      <PageView
        label={currentView.label}
        detail={currentView.detail}
        color={currentView.color}
      />

      <p className="text-[11px] font-mono-tech text-slate-500">
        Scoped router simulation keeps the outer Mission Control URL intact at{" "}
        <code className="text-[#7C3AED] font-semibold">/mission/day-4</code> (no nested &lt;Router&gt; conflict).
      </p>
    </div>
  );
};
