import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  CodeIcon,
  LayersIcon,
  SplitIcon,
} from "../components/Icons";
import { MISSIONS } from "../data/missions";

const MissionPreviewPage = ({
  completedIds,
  onToggleComplete,
  onLogLaunch,
}) => {
  const { id } = useParams();
  const missionIndex = MISSIONS.findIndex((m) => m.id === id);
  const mission = MISSIONS[missionIndex];

  const [activeSubId, setActiveSubId] = useState("");
  const [viewAll, setViewAll] = useState(false);
  const lastLoggedRef = useRef(null);

  useEffect(() => {
    if (!mission) return;
    setActiveSubId(mission.subTasks[0]?.id || "");
    setViewAll(false);
    if (lastLoggedRef.current !== mission.id) {
      lastLoggedRef.current = mission.id;
      onLogLaunch("launch", `Launched ${mission.number} (${mission.day}: ${mission.title}).`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [mission?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!mission) {
    return (
      <div className="glass-panel rounded-2xl p-12 text-center space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900">Mission Not Found</h2>
        <p className="text-sm text-slate-500">The requested mission coordinates do not exist.</p>
        <Link
          to="/missions"
          className="btn-launch inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Missions
        </Link>
      </div>
    );
  }

  const isCompleted = completedIds.includes(mission.id);
  const prevMission = missionIndex > 0 ? MISSIONS[missionIndex - 1] : null;
  const nextMission =
    missionIndex < MISSIONS.length - 1 ? MISSIONS[missionIndex + 1] : null;
  const activeSub =
    mission.subTasks.find((s) => s.id === activeSubId) || mission.subTasks[0];
  const ActiveComponent = activeSub.Component;

  return (
    <div className="animate-page-enter space-y-6">
      {/* Top Bar Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/missions"
          className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-white hover:border-[#7C3AED]/45 hover:bg-violet-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:text-[#7C3AED] transition shadow-sm"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Missions
        </Link>

        <button
          onClick={() => onToggleComplete(mission.id)}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold uppercase tracking-wider border transition cursor-pointer ${
            isCompleted
              ? "bg-[#10B981] border-[#059669] text-white shadow-[0_8px_22px_rgba(16,185,129,0.28)] hover:bg-[#059669]"
              : "btn-launch border-transparent text-white"
          }`}
        >
          <CheckCircleIcon className="w-4 h-4" />
          {isCompleted ? "Mission Completed" : `Mark Complete (+${mission.xp} XP)`}
        </button>
      </div>

      {/* Mission Brief Header */}
      <section className="glass-panel-strong hud-corners rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-display text-xs font-bold tracking-wider px-2.5 py-1 rounded-lg bg-violet-50 border border-violet-200 text-[#7C3AED]">
            {mission.number}
          </span>
          <span className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-lg bg-pink-50 border border-pink-200 text-[#EC4899]">
            {mission.day}
          </span>
          <span className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-[#2563EB]">
            {mission.category}
          </span>
          <span className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-[#D97706]">
            {mission.difficulty}
          </span>
          <span className="ml-auto font-mono-tech text-[11px] text-slate-500 inline-flex items-center gap-1.5">
            <CodeIcon className="w-3.5 h-3.5 text-[#06B6D4]" />
            {mission.folder}
          </span>
        </div>

        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {mission.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed font-medium">
            {mission.question}
          </p>
          <p className="text-xs text-slate-500 mt-1.5">{mission.description}</p>
        </div>
      </section>

      {/* Sub-task Selector Toolbar */}
      {mission.subTasks.length > 1 && (
        <div className="glass-panel rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 text-[11px] font-mono-tech uppercase tracking-wider text-slate-500 font-semibold">
              <LayersIcon className="w-3.5 h-3.5 text-[#7C3AED]" />
              Sub-tasks:
            </span>
            {mission.subTasks.map((sub) => {
              const selected = !viewAll && sub.id === activeSub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => {
                    setViewAll(false);
                    setActiveSubId(sub.id);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                    selected
                      ? "bg-gradient-to-r from-[#7C3AED] to-[#2563EB] border-transparent text-white shadow-[0_6px_16px_rgba(124,58,237,0.22)]"
                      : "bg-white border-violet-200 text-slate-600 hover:text-[#7C3AED] hover:border-[#7C3AED]/45"
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setViewAll((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono-tech font-semibold border transition cursor-pointer ${
              viewAll
                ? "bg-[#EC4899] border-[#EC4899] text-white shadow-[0_6px_16px_rgba(236,72,153,0.24)]"
                : "bg-pink-50 border-pink-200 text-[#DB2777] hover:bg-pink-100"
            }`}
          >
            <SplitIcon className="w-3.5 h-3.5" />
            {viewAll ? "Single View" : "View All Sub-tasks"}
          </button>
        </div>
      )}

      {/* LIVE MISSION PREVIEW WORKSPACE */}
      {viewAll ? (
        <div className="space-y-5">
          {mission.subTasks.map((sub, idx) => {
            const SubComp = sub.Component;
            return (
              <section key={sub.id} className="preview-stage rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between gap-2 px-5 py-3 border-b border-violet-100 bg-gradient-to-r from-violet-50/80 via-white to-cyan-50/80">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
                    <span className="font-display text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Sub-task {idx + 1}: {sub.label}
                    </span>
                    <span className="hidden sm:inline text-[11px] font-mono-tech text-slate-500">
                      — {sub.subtitle}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[#10B981]">
                    Live Output
                  </span>
                </div>
                <div className="p-5 sm:p-7">
                  <SubComp />
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <section className="preview-stage rounded-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-violet-100 bg-gradient-to-r from-violet-50/85 via-white to-cyan-50/85">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EC4899]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" />
              </div>
              <div className="leading-tight">
                <span className="font-display text-xs font-bold text-slate-900 tracking-wider">
                  {activeSub.label}
                </span>
                <span className="block sm:inline sm:ml-2 text-[11px] font-mono-tech text-slate-500">
                  {activeSub.subtitle}
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[#10B981]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
              Live Preview
            </span>
          </div>

          <div className="p-5 sm:p-8 min-h-[260px]">
            <ActiveComponent key={`${mission.id}-${activeSub.id}`} />
          </div>
        </section>
      )}

      {/* Prev / Next Mission Footer */}
      <div className="grid sm:grid-cols-2 gap-4 pt-2">
        {prevMission ? (
          <Link
            to={`/mission/${prevMission.id}`}
            className="glass-card rounded-2xl p-4 flex items-center gap-3 group"
          >
            <ArrowLeftIcon className="w-5 h-5 text-[#2563EB] shrink-0 group-hover:-translate-x-1 transition" />
            <div className="min-w-0">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                Previous · {prevMission.day}
              </p>
              <p className="font-display text-sm font-bold text-slate-900 truncate">
                {prevMission.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextMission && (
          <Link
            to={`/mission/${nextMission.id}`}
            className="glass-card rounded-2xl p-4 flex items-center justify-end gap-3 text-right group"
          >
            <div className="min-w-0">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                Next · {nextMission.day}
              </p>
              <p className="font-display text-sm font-bold text-slate-900 truncate">
                {nextMission.title}
              </p>
            </div>
            <ArrowRightIcon className="w-5 h-5 text-[#7C3AED] shrink-0 group-hover:translate-x-1 transition" />
          </Link>
        )}
      </div>
    </div>
  );
};

export default MissionPreviewPage;
