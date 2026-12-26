import { useMemo } from "react";

function seededRandom(seed) {
  let x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const SpaceBackground = () => {
  const stars = useMemo(() => {
    return Array.from({ length: 65 }, (_, i) => {
      const size = seededRandom(i + 1) > 0.8 ? 4 : seededRandom(i + 7) > 0.45 ? 2.8 : 2;
      const colorRoll = seededRandom(i + 23);
      const color =
        colorRoll > 0.78
          ? "#7C3AED"
          : colorRoll > 0.52
          ? "#2563EB"
          : colorRoll > 0.28
          ? "#06B6D4"
          : "#EC4899";
      return {
        id: i,
        left: `${(seededRandom(i + 3) * 100).toFixed(2)}%`,
        top: `${(seededRandom(i + 11) * 100).toFixed(2)}%`,
        size: `${size}px`,
        duration: `${(3.2 + seededRandom(i + 19) * 4.5).toFixed(2)}s`,
        delay: `${(seededRandom(i + 31) * 4.5).toFixed(2)}s`,
        color,
      };
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 bg-[#F5F3FF]"
    >
      {/* Soft colorful pastel nebula gradients */}
      <div
        className="absolute -top-44 -left-32 h-[560px] w-[560px] rounded-full blur-[120px] opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(236,72,153,0.12) 48%, transparent 74%)",
        }}
      />
      <div
        className="absolute top-[12%] -right-40 h-[620px] w-[620px] rounded-full blur-[130px] opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.24) 0%, rgba(37,99,235,0.16) 50%, transparent 76%)",
        }}
      />
      <div
        className="absolute -bottom-48 left-[25%] h-[520px] w-[520px] rounded-full blur-[130px] opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(245,158,11,0.18) 0%, rgba(236,72,153,0.12) 50%, transparent 78%)",
        }}
      />

      {/* Subtle light grid */}
      <div className="cosmic-grid absolute inset-0 opacity-75" />

      {/* Ringed Pastel Planet Decorative Orb (top-right) */}
      <div className="animate-float-slow hidden lg:block absolute -top-12 right-12 h-56 w-56 opacity-60">
        <div
          className="absolute inset-8 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 28%, #FFFFFF 0%, #C4B5FD 38%, #60A5FA 78%, #7C3AED 100%)",
            boxShadow:
              "0 18px 46px rgba(124, 58, 237, 0.22), inset -12px -16px 26px rgba(37, 99, 235, 0.25)",
          }}
        />
        <div
          className="absolute left-0 right-0 top-[42%] h-14 rounded-[100%]"
          style={{
            border: "2.2px solid rgba(124, 58, 237, 0.38)",
            transform: "rotate(-18deg)",
            boxShadow: "0 0 18px rgba(6, 182, 212, 0.28)",
          }}
        />
        <div
          className="absolute left-3 right-3 top-[45%] h-10 rounded-[100%]"
          style={{
            border: "1.4px dashed rgba(236, 72, 153, 0.42)",
            transform: "rotate(-18deg)",
          }}
        />
      </div>

      {/* Soft Glowing Moon Orb (bottom-left) */}
      <div className="animate-float-slow hidden md:block absolute bottom-10 -left-16 h-44 w-44 opacity-45">
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(circle at 68% 30%, #FFFFFF 0%, #A5F3FC 35%, #DDD6FE 70%, #EC4899 100%)",
            boxShadow: "0 16px 48px rgba(6, 182, 212, 0.24)",
          }}
        />
      </div>

      {/* Colorful twinkling cosmic particles */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            backgroundColor: star.color,
            opacity: 0.45,
            boxShadow: `0 0 8px ${star.color}55`,
            animation: `twinkle ${star.duration} ease-in-out ${star.delay} infinite`,
          }}
        />
      ))}

      {/* Occasional subtle shooting stars */}
      <span className="shooting-star top-12 left-[15%]" style={{ animationDelay: "1.5s" }} />
      <span className="shooting-star top-36 left-[52%]" style={{ animationDelay: "7s" }} />
    </div>
  );
};

export default SpaceBackground;
