const CircularProgress = ({
  percentage = 0,
  size = 200,
  strokeWidth = 14,
  completed = 0,
  total = 11,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      {/* Soft colorful ambient halo */}
      <div
        className="animate-pulse-ring absolute inset-4 rounded-full blur-2xl opacity-45"
        style={{
          background:
            "conic-gradient(from 120deg, rgba(124,58,237,0.38), rgba(37,99,235,0.3), rgba(6,182,212,0.34), rgba(236,72,153,0.32), rgba(124,58,237,0.38))",
        }}
      />

      {/* Rotating outer dashed telemetry ring */}
      <svg
        className="animate-orbit-spin absolute inset-0"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius + strokeWidth / 2 - 2}
          fill="none"
          stroke="rgba(124, 58, 237, 0.25)"
          strokeWidth="1.4"
          strokeDasharray="4 10"
        />
      </svg>

      {/* Main progress ring */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90 drop-shadow-[0_10px_22px_rgba(124,58,237,0.22)]"
      >
        <defs>
          <linearGradient id="missionRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="45%" stopColor="#2563EB" />
            <stop offset="80%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="#FFFFFF"
          stroke="#EDE9FE"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#missionRingGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            transition: "stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </svg>

      {/* Center readout */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#7C3AED] font-semibold">
          Sync Progress
        </span>
        <span className="font-display text-4xl font-bold text-neon-gradient leading-tight mt-0.5">
          {Math.round(clamped)}%
        </span>
        <span className="text-xs text-slate-500 mt-1">
          <span className="font-bold text-[#2563EB]">{completed}</span> / {total} Missions
        </span>
      </div>
    </div>
  );
};

export default CircularProgress;
