import { useMemo, useState } from "react";
import MissionCard from "../components/MissionCard";
import { SearchIcon } from "../components/Icons";
import { CATEGORIES, MISSIONS } from "../data/missions";

const MissionsPage = ({ completedIds }) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MISSIONS.filter((m) => {
      const matchCat = category === "All" || m.category === category;
      const isDone = completedIds.includes(m.id);
      const matchStatus =
        statusFilter === "all" ||
        (statusFilter === "completed" && isDone) ||
        (statusFilter === "pending" && !isDone);
      const subText = m.subTasks.map((s) => `${s.label} ${s.subtitle}`).join(" ");
      const matchQuery =
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.day.toLowerCase().includes(q) ||
        m.folder.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.question.toLowerCase().includes(q) ||
        subText.toLowerCase().includes(q);
      return matchCat && matchStatus && matchQuery;
    });
  }, [query, category, statusFilter, completedIds]);

  return (
    <div className="animate-page-enter space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#7C3AED] font-semibold">
            Mission Control Deck
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            All 11 React <span className="text-neon-gradient">Missions</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Click Launch Mission on any card to open all sub-tasks and live component output directly.
          </p>
        </div>

        {/* Status Filter Pills */}
        <div className="inline-flex rounded-xl border border-violet-200 bg-white/90 p-1 self-start shadow-sm">
          {[
            { id: "all", label: `All (${MISSIONS.length})` },
            { id: "pending", label: "Pending" },
            { id: "completed", label: "Done" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                statusFilter === tab.id
                  ? "bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#7C3AED]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search + Concept Filter Toolbar */}
      <div className="glass-panel rounded-2xl p-4 space-y-4">
        <div className="relative max-w-lg">
          <SearchIcon className="w-4 h-4 text-[#7C3AED] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search DAY 7, fruit, router, login, useState, sub-task..."
            className="w-full rounded-xl bg-white border border-violet-200 pl-10 pr-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-violet-100 transition"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                category === cat
                  ? "bg-gradient-to-r from-[#7C3AED] to-[#2563EB] border-transparent text-white shadow-[0_6px_16px_rgba(124,58,237,0.24)]"
                  : "bg-white border-violet-200/80 text-slate-600 hover:text-[#7C3AED] hover:border-[#7C3AED]/45"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Mission Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center space-y-3">
          <p className="font-display text-lg text-slate-900">No Missions Found</p>
          <p className="text-sm text-slate-500">
            Try clearing your search query or switching concept filters.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("All");
              setStatusFilter("all");
            }}
            className="btn-launch mt-2 rounded-xl px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
              completed={completedIds.includes(mission.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MissionsPage;
