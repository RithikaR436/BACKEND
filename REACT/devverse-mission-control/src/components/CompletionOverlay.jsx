import { useEffect } from "react";
import { SparklesIcon, TrophyIcon } from "./Icons";

const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 110 + (i % 3) * 42;
  return {
    id: i,
    tx: `${Math.round(Math.cos(angle) * dist)}px`,
    ty: `${Math.round(Math.sin(angle) * dist)}px`,
    color:
      i % 4 === 0
        ? "#7C3AED"
        : i % 4 === 1
        ? "#2563EB"
        : i % 4 === 2
        ? "#06B6D4"
        : "#EC4899",
    delay: `${(i % 4) * 0.04}s`,
  };
});

const CompletionOverlay = ({ event, onClose }) => {
  useEffect(() => {
    if (!event) return;
    const timer = setTimeout(onClose, 3200);
    return () => clearTimeout(timer);
  }, [event, onClose]);

  if (!event) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-violet-950/25 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="animate-badge-pop relative bg-white hud-corners max-w-sm w-full rounded-3xl p-7 text-center border border-violet-200 shadow-[0_24px_70px_rgba(124,58,237,0.24)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bursting particles */}
        <div className="pointer-events-none absolute inset-0 overflow-visible">
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className="absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-full"
              style={{
                backgroundColor: p.color,
                boxShadow: `0 0 10px ${p.color}`,
                "--tx": p.tx,
                "--ty": p.ty,
                animation: `particleBurst 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${p.delay} forwards`,
              }}
            />
          ))}
        </div>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#2563EB] to-[#06B6D4] shadow-[0_12px_28px_rgba(124,58,237,0.3)]">
          {event.leveledUp ? (
            <TrophyIcon className="h-8 w-8 text-[#FCD34D]" />
          ) : (
            <SparklesIcon className="h-8 w-8 text-white" />
          )}
        </div>

        <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#10B981] font-bold">
          Mission Complete
        </p>
        <h3 className="font-display text-xl font-bold text-slate-900 mt-2">
          {event.title}
        </h3>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-sm font-bold text-[#7C3AED]">
          <span>+{event.xp} XP Earned</span>
        </div>
        {event.leveledUp && (
          <p className="mt-3 text-xs font-semibold text-[#D97706]">
            Rank Up! You reached {event.newRank}
          </p>
        )}
        <button
          onClick={onClose}
          className="btn-launch mt-5 w-full rounded-xl py-2.5 text-xs font-bold uppercase tracking-widest text-white cursor-pointer"
        >
          Continue Mission
        </button>
      </div>
    </div>
  );
};

export default CompletionOverlay;
