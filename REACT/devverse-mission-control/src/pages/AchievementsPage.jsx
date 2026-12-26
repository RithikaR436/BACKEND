import {
  CodeIcon,
  LayersIcon,
  LockIcon,
  PlanetIcon,
  ResetIcon,
  RocketIcon,
  RouteIcon,
  ShieldIcon,
  TrophyIcon,
  ZapIcon,
} from "../components/Icons";
import { ACHIEVEMENTS } from "../data/missions";

const ICON_MAP = {
  rocket: RocketIcon,
  layers: LayersIcon,
  route: RouteIcon,
  zap: ZapIcon,
  code: CodeIcon,
  shield: ShieldIcon,
  planet: PlanetIcon,
  trophy: TrophyIcon,
};

const AchievementsPage = ({
  completedIds,
  totalXp,
  rank,
  activities,
  onResetProgress,
}) => {
  const rankPercent = Math.min(100, Math.round((totalXp / rank.nextXp) * 100));
  const unlockedCount = ACHIEVEMENTS.filter((a) => a.check(completedIds)).length;

  return (
    <div className="animate-page-enter space-y-8">
      {/* Header + Rank Panel */}
      <div className="glass-panel-strong hud-corners rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#7C3AED] font-semibold">
            Developer Credentials
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
            Achievements &amp; <span className="text-neon-gradient">Rank Vault</span>
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            {unlockedCount} of {ACHIEVEMENTS.length} cosmic badges unlocked · Total XP:{" "}
            <span className="text-[#2563EB] font-bold">{totalXp} XP</span>
          </p>
        </div>

        <div className="w-full md:w-80 space-y-2 rounded-2xl border border-violet-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-mono-tech font-semibold">
            <span className="text-[#7C3AED]">
              LVL {rank.level} · {rank.name}
            </span>
            <span className="text-[#2563EB]">{rankPercent}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-violet-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] via-[#2563EB] to-[#06B6D4] transition-all duration-700"
              style={{ width: `${rankPercent}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500 font-mono-tech">
            {totalXp} / {rank.nextXp} XP toward next tier
          </p>
        </div>
      </div>

      {/* Badges Grid */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ACHIEVEMENTS.map((badge) => {
          const unlocked = badge.check(completedIds);
          const Icon = ICON_MAP[badge.icon] || TrophyIcon;
          return (
            <div
              key={badge.id}
              className={`rounded-2xl border p-5 transition ${
                unlocked
                  ? "glass-card border-violet-300 shadow-[0_12px_28px_rgba(124,58,237,0.14)]"
                  : "border-violet-100 bg-white/65 opacity-70"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                    unlocked
                      ? "bg-gradient-to-br from-[#7C3AED] via-[#2563EB] to-[#06B6D4] border-transparent text-white shadow-md"
                      : "bg-slate-100 border-slate-200 text-slate-400"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                {unlocked ? (
                  <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-[#10B981] border border-emerald-200">
                    Unlocked
                  </span>
                ) : (
                  <LockIcon className="w-4 h-4 text-slate-400" />
                )}
              </div>
              <h3 className="font-display text-sm font-bold text-slate-900">{badge.title}</h3>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{badge.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Activity Log + Reset */}
      <section className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900">Mission Activity Log</h2>
          <button
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50 hover:bg-pink-100 px-3.5 py-2 text-xs font-semibold text-[#DB2777] transition cursor-pointer"
          >
            <ResetIcon className="w-3.5 h-3.5" />
            Reset Saved Progress
          </button>
        </div>
        <div className="divide-y divide-violet-100 max-h-72 overflow-y-auto">
          {activities.map((entry) => (
            <div key={entry.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
              <span className="text-slate-700 font-medium">{entry.text}</span>
              <span className="font-mono-tech text-[10px] text-slate-400 shrink-0">
                {entry.time}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AchievementsPage;
