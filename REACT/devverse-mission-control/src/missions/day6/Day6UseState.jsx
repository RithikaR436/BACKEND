import { useState } from "react";
import { EyeIcon, EyeOffIcon, ResetIcon } from "../../components/Icons";

// Task 1: useState Counter
export const Day6Counter = () => {
  const [process, setProcess] = useState(0);
  const [steps, setSteps] = useState([]);

  const record = (label, next) => {
    setProcess(next);
    setSteps((prev) => [`${label} → ${next}`, ...prev].slice(0, 5));
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 shadow-[0_14px_34px_rgba(124,58,237,0.16)]">
        <span className="font-display text-5xl font-bold text-neon-gradient">
          {process}
        </span>
        <span className="absolute -bottom-2.5 rounded-full bg-white border border-violet-200 px-2.5 py-0.5 text-[10px] font-mono-tech font-semibold text-[#7C3AED] shadow-sm">
          process state
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => record("Increment (+1)", process + 1)}
          className="px-5 py-2.5 rounded-xl bg-cyan-50 border border-cyan-300 text-[#0891B2] font-bold text-sm hover:bg-cyan-100 transition cursor-pointer"
        >
          Increament
        </button>
        <button
          onClick={() => record("Decrement (-1)", process - 1)}
          className="px-5 py-2.5 rounded-xl bg-pink-50 border border-pink-300 text-[#DB2777] font-bold text-sm hover:bg-pink-100 transition cursor-pointer"
        >
          Decrement
        </button>
        <button
          onClick={() => record("Reset", 0)}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-200 transition cursor-pointer"
        >
          <ResetIcon className="w-4 h-4" />
          Reset
        </button>
      </div>

      {steps.length > 0 && (
        <div className="w-full max-w-md rounded-xl border border-violet-200 bg-violet-50/45 p-3.5">
          <p className="text-[10px] font-mono-tech font-semibold uppercase tracking-widest text-slate-500 mb-1.5">
            State Transition Log
          </p>
          <div className="flex flex-wrap gap-2">
            {steps.map((s, idx) => (
              <span
                key={idx}
                className={`text-[11px] font-mono-tech font-semibold px-2.5 py-1 rounded-md border ${
                  idx === 0
                    ? "border-violet-300 bg-white text-[#7C3AED] shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Task 2: Password Show / Hide
export const Day6HideShow = () => {
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("React@2026");

  return (
    <div className="grid md:grid-cols-2 gap-5 py-2">
      {/* Original boolean toggle */}
      <div className="rounded-xl border border-violet-200 bg-violet-50/45 p-5 flex flex-col items-center justify-center gap-4 text-center">
        <span className="text-[10px] font-mono-tech font-bold uppercase tracking-widest text-[#2563EB]">
          Original DAY6 Task 2
        </span>
        <div className="min-h-10 flex items-center justify-center">
          <h3 className="text-xl font-bold text-slate-900 tracking-wide">
            {show ? "Show Password" : "••••••••••"}
          </h3>
        </div>
        <button
          onClick={() => setShow(!show)}
          className="rounded-2xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold px-6 py-2.5 transition cursor-pointer shadow-md shadow-blue-500/20"
        >
          Password
        </button>
        <p className="text-[11px] font-mono-tech text-slate-500">
          show ={" "}
          <span className={show ? "text-[#10B981] font-bold" : "text-[#EC4899] font-bold"}>
            {String(show)}
          </span>
        </p>
      </div>

      {/* Live interactive input toggle */}
      <div className="rounded-xl border border-pink-200 bg-pink-50/35 p-5 flex flex-col justify-center gap-4">
        <span className="text-[10px] font-mono-tech font-bold uppercase tracking-widest text-[#EC4899]">
          Live Password Input Mode
        </span>
        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type secret password"
            className="w-full rounded-xl bg-white border border-violet-200 px-4 py-3 pr-12 text-sm text-slate-800 font-mono-tech focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#7C3AED] transition cursor-pointer"
          >
            {show ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
          </button>
        </div>
        <p className="text-xs text-slate-600">
          Input type dynamically switches between{" "}
          <code className="text-[#2563EB] font-semibold">&quot;password&quot;</code> and{" "}
          <code className="text-[#7C3AED] font-semibold">&quot;text&quot;</code> using the same{" "}
          <code className="text-[#2563EB] font-semibold">show</code> state.
        </p>
      </div>
    </div>
  );
};
