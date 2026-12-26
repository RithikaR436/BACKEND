import { useState } from "react";

const FlowHome = ({ onNavigate }) => (
  <div className="flex flex-col items-center justify-center gap-4 bg-violet-50/60 border border-violet-200 hover:border-[#F59E0B] hover:shadow-[0_12px_28px_rgba(245,158,11,0.16)] rounded-2xl p-10 transition">
    <p className="font-mono-tech text-xs text-slate-500">&lt;Home /&gt; · Route: /</p>
    <button
      type="button"
      onClick={() => onNavigate("/Products")}
      className="bg-[#2563EB] hover:bg-blue-700 text-white font-bold rounded-2xl px-6 py-3 transition cursor-pointer shadow-lg shadow-blue-500/25"
    >
      process
    </button>
  </div>
);

const FlowProducts = ({ onNavigate }) => (
  <div className="flex flex-col items-center justify-center gap-4 bg-cyan-50/60 border border-cyan-200 hover:border-[#F59E0B] hover:shadow-[0_12px_28px_rgba(245,158,11,0.16)] rounded-2xl p-10 transition">
    <p className="font-mono-tech text-xs text-slate-500">&lt;Products /&gt; · Route: /Products</p>
    <button
      type="button"
      onClick={() => onNavigate(-1)}
      className="bg-[#7C3AED] hover:bg-violet-700 text-white font-bold rounded-2xl px-6 py-3 transition cursor-pointer shadow-lg shadow-violet-500/25"
    >
      Back the page
    </button>
  </div>
);

export const Day5NavigateDemo = () => {
  const [stack, setStack] = useState(["/"]);
  const [historyLog, setHistoryLog] = useState(["Initial route: /"]);

  const pathname = stack[stack.length - 1];

  const handleNavigate = (target) => {
    if (typeof target === "number") {
      if (target < 0 && stack.length > 1) {
        const nextStack = stack.slice(0, Math.max(1, stack.length + target));
        setStack(nextStack);
        setHistoryLog((prev) =>
          [`navigate(${target}) → ${nextStack[nextStack.length - 1]}`, ...prev].slice(0, 5)
        );
      }
      return;
    }
    setStack((prev) => [...prev, target]);
    setHistoryLog((prev) => [`navigate("${target}") → active`, ...prev].slice(0, 5));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-100 border border-violet-200 px-3.5 py-2 font-mono-tech text-xs">
        <span>
          <span className="text-slate-500">sandbox://navigate</span>
          <span className="text-[#2563EB] font-semibold">{pathname}</span>
        </span>
        <span className="text-[#7C3AED] font-semibold">
          History depth: {stack.length} · useNavigate() flow
        </span>
      </div>

      {pathname === "/Products" ? (
        <FlowProducts onNavigate={handleNavigate} />
      ) : (
        <FlowHome onNavigate={handleNavigate} />
      )}

      <div className="rounded-xl border border-violet-200 bg-violet-50/40 p-4">
        <p className="text-[11px] font-mono-tech font-semibold uppercase tracking-widest text-slate-500 mb-2">
          Navigation Call Log
        </p>
        <ul className="space-y-1 font-mono-tech text-xs">
          {historyLog.map((entry, idx) => (
            <li key={idx} className={idx === 0 ? "text-[#7C3AED] font-semibold" : "text-slate-500"}>
              {idx === 0 ? "▸ " : "  "}
              {entry}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export const Day5Placeholders = () => (
  <div className="grid sm:grid-cols-2 gap-4">
    <div className="rounded-xl border border-violet-200 bg-white p-5 shadow-sm">
      <p className="font-mono-tech text-xs font-semibold text-[#2563EB] mb-2">Datas.jsx</p>
      <div className="rounded-lg bg-violet-50 border border-violet-200 p-4 text-center text-slate-800 font-semibold">
        Datas
      </div>
      <p className="text-xs text-slate-500 mt-3">Simple placeholder functional component.</p>
    </div>
    <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5">
      <p className="font-mono-tech text-xs font-semibold text-[#D97706] mb-2">Productlist.jsx</p>
      <div className="rounded-lg bg-white border border-dashed border-amber-300 p-4 text-center text-slate-400 text-sm">
        Empty scaffold file
      </div>
      <p className="text-xs text-slate-600 mt-3">
        File exists in DAY5 with no exported component yet.
      </p>
    </div>
  </div>
);
