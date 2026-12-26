import { Link } from "react-router-dom";
import CircularProgress from "../components/CircularProgress";
import MissionCard from "../components/MissionCard";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClockIcon,
  FlameIcon,
  RocketIcon,
  SparklesIcon,
  TrophyIcon,
  ZapIcon,
} from "../components/Icons";
import { ACHIEVEMENTS, MISSIONS } from "../data/missions";

const DashboardPage = ({
  completedIds,
  completedCount,
  pendingCount,
  totalCount,
  progressPercent,
  streak,
  totalXp,
  rank,
  activities,
}) => {
  const nextMission =
    MISSIONS.find((m) => !completedIds.includes(m.id)) || MISSIONS[0];
  const unlockedCount = ACHIEVEMENTS.filter((a) => a.check(completedIds)).length;
  const rankProgress = Math.min(100, Math.round((totalXp / rank.nextXp) * 100));

  const statCards = [
    {
      label: "Total Missions",
      value: totalCount,
      sub: "DAY 1 – DAY 11",
      icon: RocketIcon,
      accent: "text-[#7C3AED] border-violet-200 bg-violet-50",
    },
    {
      label: "Completed",
      value: completedCount,
      sub: `${Math.round(progressPercent)}% synced`,
      icon: CheckCircleIcon,
      accent: "text-[#10B981] border-emerald-200 bg-emerald-50",
    },
    {
      label: "Pending",
      value: pendingCount,
      sub: pendingCount === 0 ? "All cleared!" : "Ready to launch",
      icon: ClockIcon,
      accent: "text-[#F59E0B] border-amber-200 bg-amber-50",
    },
    {
      label: "Coding Streak",
      value: `${streak}d`,
      sub: "Active streak",
      icon: FlameIcon,
      accent: "text-[#EC4899] border-pink-200 bg-pink-50",
    },
  ];

  return (
    <div className="animate-page-enter space-y-8">
      {/* Hero Section */}
      <section className="glass-panel-strong hud-corners rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-[95px] opacity-35"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.45) 0%, rgba(6,182,212,0.35) 55%, transparent 80%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -bottom-24 h-64 w-64 rounded-full blur-[90px] opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(245,158,11,0.25) 60%, transparent 80%)",
          }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/90 px-3.5 py-1 text-[11px] font-mono-tech uppercase tracking-[0.22em] text-[#7C3AED] font-semibold">
              <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
              Command Center Online · 11 React DAYs Loaded
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Welcome Back,{" "}
              <span className="text-neon-gradient">Developer!</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Every daily React task and sub-task from{" "}
              <code className="text-[#7C3AED] font-semibold bg-violet-50 px-1.5 py-0.5 rounded">DAY 1</code>{" "}
              to{" "}
              <code className="text-[#2563EB] font-semibold bg-blue-50 px-1.5 py-0.5 rounded">DAY 11</code>{" "}
              is live right here. Launch any mission to inspect sub-tasks and interact with real component output instantly.
            </p>

            {/* XP & Level mini bar */}
            <div className="max-w-md mx-auto lg:mx-0 pt-1">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[#7C3AED] font-semibold">
                  <ZapIcon className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Level {rank.level} · {rank.name}
                </span>
                <span className="font-mono-tech font-bold text-[#2563EB]">
                  {totalXp} / {rank.nextXp} XP
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-violet-100 border border-violet-200/70 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] transition-all duration-700"
                  style={{ width: `${rankProgress}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <Link
                to={`/mission/${nextMission.id}`}
                className="btn-launch inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
              >
                <RocketIcon className="w-4 h-4" />
                Launch {nextMission.number} ({nextMission.day})
              </Link>
              <Link
                to="/missions"
                className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-white hover:bg-violet-50 hover:border-[#7C3AED]/40 px-5 py-3 text-sm font-semibold text-slate-700 hover:text-[#7C3AED] transition shadow-sm"
              >
                Browse All 11 Missions
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Large Circular Progress Ring */}
          <div className="shrink-0">
            <CircularProgress
              percentage={progressPercent}
              completed={completedCount}
              total={totalCount}
              size={220}
              strokeWidth={15}
            />
          </div>
        </div>
      </section>

      {/* Telemetry Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, sub, icon: Icon, accent }) => (
          <div key={label} className="glass-panel rounded-2xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                {label}
              </span>
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl border ${accent}`}>
                <Icon className="w-4 h-4" />
              </span>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-slate-900">{value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Today's Missions + Recent Activity */}
      <section className="grid lg:grid-cols-3 gap-6">
        {/* Today's Mission Deck */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#7C3AED] font-semibold">
                Daily Dispatch
              </p>
              <h2 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                Today&apos;s Missions
              </h2>
            </div>
            <Link
              to="/missions"
              className="text-xs font-mono-tech font-semibold text-[#2563EB] hover:text-[#7C3AED] inline-flex items-center gap-1 transition"
            >
              View All ({totalCount})
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {MISSIONS.slice(0, 4).map((mission) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                completed={completedIds.includes(mission.id)}
              />
            ))}
          </div>
        </div>

        {/* Right rail: Recent Activity + Badge summary */}
        <div className="space-y-6">
          {/* Achievement Snapshot */}
          <Link
            to="/achievements"
            className="glass-card rounded-2xl p-5 block group border-amber-200/80"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 border border-amber-200">
                  <TrophyIcon className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#D97706] font-semibold">
                    Achievements
                  </p>
                  <p className="font-display text-lg font-bold text-slate-900">
                    {unlockedCount} / {ACHIEVEMENTS.length} Badges
                  </p>
                </div>
              </div>
              <ArrowRightIcon className="w-4 h-4 text-slate-400 group-hover:text-[#7C3AED] transition" />
            </div>
          </Link>

          {/* Recent Activity Timeline */}
          <div className="glass-panel rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2">
              <SparklesIcon className="w-4 h-4 text-[#EC4899]" />
              <h3 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider">
                Recent Activity
              </h3>
            </div>

            <ol className="relative border-l-2 border-violet-100 ml-2 space-y-4 max-h-80 overflow-y-auto pr-1">
              {activities.slice(0, 7).map((item) => (
                <li key={item.id} className="ml-4 relative">
                  <span
                    className={`absolute -left-[22px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white ${
                      item.type === "complete"
                        ? "bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                        : item.type === "launch"
                        ? "bg-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                        : item.type === "undo"
                        ? "bg-[#F59E0B]"
                        : "bg-[#7C3AED]"
                    }`}
                  />
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{item.text}</p>
                  <p className="font-mono-tech text-[10px] text-slate-400 mt-0.5">{item.time}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
