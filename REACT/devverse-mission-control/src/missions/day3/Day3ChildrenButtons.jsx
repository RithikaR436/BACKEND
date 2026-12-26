import { useState } from "react";

// Task 1: Children Props Card
const Card = ({ children }) => (
  <div className="rounded-xl border border-violet-200 bg-white text-slate-900 p-5 shadow-[0_8px_24px_rgba(124,58,237,0.1)] space-y-2">
    {children}
  </div>
);

const Studentdetail = ({ title, work }) => (
  <div className="space-y-1">
    <p className="text-base">
      <span className="font-semibold text-slate-500">Student Name:</span>{" "}
      <span className="font-bold text-slate-900">{title}</span>
    </p>
    <p className="text-base">
      <span className="font-semibold text-slate-500">Course:</span>{" "}
      <span className="font-bold text-[#2563EB]">{work}</span>
    </p>
  </div>
);

const Timing = ({ Time }) => (
  <div className="pt-2 border-t border-violet-100">
    <p className="text-sm font-semibold text-[#7C3AED]">Class Timing : {Time}</p>
  </div>
);

export const Day3ChildrenCard = () => {
  const [title, setTitle] = useState("Rithika");
  const [work, setWork] = useState("Mern Stack");
  const [time, setTime] = useState("12 PM to 2 PM");

  return (
    <div className="space-y-5">
      <div className="grid sm:grid-cols-3 gap-3">
        <label className="block">
          <span className="text-[11px] font-mono-tech font-semibold text-[#7C3AED] block mb-1">title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg bg-white border border-violet-200 px-3 py-1.5 text-sm text-slate-800 focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-mono-tech font-semibold text-[#2563EB] block mb-1">work</span>
          <input
            value={work}
            onChange={(e) => setWork(e.target.value)}
            className="w-full rounded-lg bg-white border border-violet-200 px-3 py-1.5 text-sm text-slate-800 focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100 focus:outline-none"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-mono-tech font-semibold text-[#0891B2] block mb-1">Time</span>
          <input
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full rounded-lg bg-white border border-violet-200 px-3 py-1.5 text-sm text-slate-800 focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100 focus:outline-none"
          />
        </label>
      </div>
      <div className="max-w-md mx-auto">
        <Card>
          <Studentdetail title={title} work={work} />
          <Timing Time={time} />
        </Card>
      </div>
    </div>
  );
};

// Task 2: Action Button Variants
const Actionbutton = ({ children, variant, onClick }) => (
  <button
    onClick={onClick}
    className={`rounded-lg px-5 py-2.5 font-bold text-white shadow-lg transition transform hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
      variant === "primary"
        ? "bg-[#2563EB] hover:bg-blue-700 shadow-blue-500/25"
        : "bg-[#EC4899] hover:bg-pink-600 shadow-pink-500/25"
    }`}
  >
    {children}
  </button>
);

const Save = ({ parttwo }) => <div>{parttwo}</div>;
const Delete = ({ partone }) => <div>{partone}</div>;

export const Day3ActionButtons = () => {
  const [log, setLog] = useState("Click either button to test children composition.");

  return (
    <div className="flex flex-col items-center justify-center gap-6 py-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Actionbutton
          variant="primary"
          onClick={() => setLog('Triggered <Actionbutton variant="primary"><Save parttwo="Save" /></Actionbutton>')}
        >
          <Save parttwo="Save" />
        </Actionbutton>
        <Actionbutton
          variant="danger"
          onClick={() => setLog('Triggered <Actionbutton variant="danger"><Delete partone="Delete" /></Actionbutton>')}
        >
          <Delete partone="Delete" />
        </Actionbutton>
      </div>
      <div className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-2.5 text-xs font-mono-tech font-medium text-[#7C3AED] max-w-lg text-center">
        {log}
      </div>
    </div>
  );
};

// Sub-task 3C: Study Notes from DAY3/REACTQUES.pdf
const NOTES_TOPICS = [
  {
    id: "history",
    title: "React History (2011–2026)",
    badge: "Pages 1–3",
    points: [
      "Before 2011: Traditional HTML, CSS & JS made large UI updates hard to maintain.",
      "2011: Jordan Walke started developing React at Facebook.",
      "2013: Open-sourced as a JS library using reusable components & Stack Reconciler.",
      "2014–2015: Babel (JSX → browser JS) & Webpack (bundling); React Native launched in 2015.",
      "2016–2017: Create React App (2016) & React Fiber reconciliation engine (2017).",
      "2020–2021: Evan You introduced Vite & Vite 2 (native ESM + HMR).",
      "2025–2026: Create React App deprecated (2025); Vite 8 introduced Rolldown Rust bundler (2026).",
    ],
  },
  {
    id: "jsx",
    title: "What is JSX?",
    badge: "Page 3",
    points: [
      "JSX stands for JavaScript XML — a syntax extension for JavaScript.",
      "Lets developers write HTML-like markup directly inside JS.",
      "Easier to read, understand, and build interactive UIs.",
      "Transformed into standard JS by tools like Babel before running in the browser.",
    ],
  },
  {
    id: "vdom",
    title: "Real DOM vs Virtual DOM",
    badge: "Page 4",
    points: [
      "Real DOM: The browser's actual webpage structure.",
      "Virtual DOM: Lightweight copy maintained by React with less memory overhead.",
      "Reconciliation: When state changes, React builds a new Virtual DOM and diffs it with the old one.",
      "Commit Phase: Only the changed parts are applied to the Real DOM.",
    ],
  },
  {
    id: "components",
    title: "Component Types",
    badge: "Pages 5–6",
    points: [
      "Components are small reusable building blocks returning JSX.",
      "Functional Components: JS functions using Hooks (useState, useEffect) — modern standard.",
      "Class Components: ES6 classes extending React.Component with a render() method — harder to maintain.",
    ],
  },
];

export const Day3Notes = () => {
  const [active, setActive] = useState("history");
  const topic = NOTES_TOPICS.find((t) => t.id === active);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {NOTES_TOPICS.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              active === t.id
                ? "bg-gradient-to-r from-[#7C3AED] to-[#2563EB] border-transparent text-white shadow-sm"
                : "bg-white border-violet-200 text-slate-600 hover:text-[#7C3AED]"
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>
      <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h4 className="font-display text-sm font-bold text-slate-900">{topic.title}</h4>
          <span className="font-mono-tech text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-cyan-50 text-[#0891B2] border border-cyan-200">
            REACTQUES.pdf · {topic.badge}
          </span>
        </div>
        <ul className="space-y-2">
          {topic.points.map((pt, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#06B6D4]" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
