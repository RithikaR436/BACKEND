import { useState } from "react";

const Box = ({ children }) => (
  <div className="rounded-xl bg-blue-100 text-slate-900 p-4 min-h-20 flex flex-wrap items-center justify-center gap-6 shadow-sm border border-blue-200">
    {children}
  </div>
);

const Home = ({ work }) => (
  <div className="rounded-lg bg-white px-4 py-2 font-medium shadow-sm border border-blue-100">
    This is part of <span className="font-bold text-[#2563EB]">{work}</span>
  </div>
);

const Fooder = ({ process }) => (
  <div className="rounded-lg bg-white px-4 py-2 font-medium shadow-sm border border-violet-100">
    New process <span className="font-bold text-[#7C3AED]">{process}</span>
  </div>
);

const Contacts = () => (
  <div className="rounded-lg border border-violet-200 bg-white px-4 py-2 text-sm text-slate-700 font-medium inline-block shadow-sm">
    contects
  </div>
);

// Sub-task 2A: Interactive props playground
export const Day2Interactive = () => {
  const [work, setWork] = useState("Wep Developer");
  const [process, setProcess] = useState("Tech Intestry");

  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="text-xs font-mono-tech font-semibold text-[#2563EB] block mb-1.5">
            Home prop: work
          </span>
          <input
            type="text"
            value={work}
            onChange={(e) => setWork(e.target.value)}
            className="w-full rounded-xl bg-white border border-violet-200 px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
          />
        </label>
        <label className="block">
          <span className="text-xs font-mono-tech font-semibold text-[#7C3AED] block mb-1.5">
            Fooder prop: process
          </span>
          <input
            type="text"
            value={process}
            onChange={(e) => setProcess(e.target.value)}
            className="w-full rounded-xl bg-white border border-violet-200 px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100"
          />
        </label>
      </div>

      <div className="space-y-3 rounded-xl border border-violet-200 bg-violet-50/45 p-5">
        <p className="text-[11px] font-mono-tech text-slate-500">
          &lt;Box&gt; wrapper receiving <code className="text-[#7C3AED] font-semibold">children</code> + dynamic props:
        </p>
        <Box>
          <Home work={work || "Developer"} />
          <Fooder process={process || "Mission Tech"} />
        </Box>
        <div className="pt-1 flex items-center gap-2">
          <Contacts />
          <span className="text-[11px] font-mono-tech text-slate-500">
            ← &lt;Contacts /&gt; sibling component
          </span>
        </div>
      </div>
    </div>
  );
};

// Sub-task 2B: Exact original snapshot
export const Day2Original = () => (
  <div className="space-y-3 rounded-xl border border-violet-200 bg-violet-50/45 p-5">
    <Box>
      <Home work="Wep Developer" />
      <Fooder process="Tech Intestry" />
    </Box>
    <Contacts />
  </div>
);
