import { Link } from "react-router-dom";
import { CheckCircleIcon, ClockIcon, LayersIcon, RocketIcon } from "./Icons";

const DIFFICULTY_STYLES = {
  Beginner: "bg-emerald-50 text-[#059669] border-emerald-200",
  Intermediate: "bg-cyan-50 text-[#0891B2] border-cyan-200",
  Advanced: "bg-pink-50 text-[#DB2777] border-pink-200",
};

const MissionCard = ({ mission, completed }) => {
  return (
    <div className="glass-card hud-corners rounded-2xl p-5 flex flex-col h-full group">
      {/* Top row: number + DAY + status */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="font-display text-xs font-bold tracking-wider px-2.5 py-1 rounded-lg bg-violet-50 border border-violet-200 text-[#7C3AED]">
            {mission.number}
          </span>
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
            {mission.day}
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-mono-tech uppercase tracking-wider font-semibold border ${
            completed
              ? "bg-emerald-50 text-[#10B981] border-emerald-200"
              : "bg-amber-50 text-[#D97706] border-amber-200"
          }`}
        >
          {completed ? (
            <>
              <CheckCircleIcon className="w-3 h-3" />
              Done
            </>
          ) : (
            <>
              <ClockIcon className="w-3 h-3 text-[#F59E0B]" />
              Pending
            </>
          )}
        </span>
      </div>

      {/* Title & Description */}
      <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-[#7C3AED] transition leading-snug">
        {mission.title}
      </h3>
      <p className="text-xs text-slate-600 mt-2 line-clamp-2 flex-1 leading-relaxed">
        {mission.question}
      </p>

      {/* Meta badges */}
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <span className="rounded-md bg-blue-50 border border-blue-200 px-2 py-0.5 text-[10px] font-mono-tech font-semibold text-[#2563EB]">
          {mission.category}
        </span>
        <span
          className={`rounded-md border px-2 py-0.5 text-[10px] font-mono-tech font-semibold ${
            DIFFICULTY_STYLES[mission.difficulty] || DIFFICULTY_STYLES.Beginner
          }`}
        >
          {mission.difficulty}
        </span>
        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-mono-tech font-semibold text-slate-600">
          <LayersIcon className="w-3 h-3 text-[#06B6D4]" />
          {mission.subTasks.length} {mission.subTasks.length === 1 ? "View" : "Sub-tasks"}
        </span>
      </div>

      {/* Footer: XP + Launch button */}
      <div className="mt-5 pt-4 border-t border-violet-100 flex items-center justify-between gap-3">
        <span className="font-mono-tech text-xs font-bold text-[#7C3AED]">
          +{mission.xp} XP
        </span>
        <Link
          to={`/mission/${mission.id}`}
          className="btn-launch inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
        >
          <RocketIcon className="w-3.5 h-3.5" />
          Launch Mission
        </Link>
      </div>
    </div>
  );
};

export default MissionCard;
