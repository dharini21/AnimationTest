import { useMemo } from "react";

const COLORS = [
  "#ffe03a", "#ff6600", "#ff2200", "#ffcc00",
  "#ffffff", "#ff9900", "#ff5555", "#ffee66", "#ffaa00",
];

export default function Explosion({ cx, cy }) {
  const particles = useMemo(() => {
    const items = [];
    // Radial particles
    for (let i = 0; i < 52; i++) {
      const angle = (i / 52) * 360 + Math.random() * 8;
      const dist = 55 + Math.random() * 120;
      const dx = Math.cos((angle * Math.PI) / 180) * dist;
      const dy = Math.sin((angle * Math.PI) / 180) * dist;
      const sz = 3 + Math.random() * 15;
      const col = COLORS[Math.floor(Math.random() * COLORS.length)];
      const dur = (0.45 + Math.random() * 0.8).toFixed(2);
      const del = (Math.random() * 0.2).toFixed(2);
      const isCircle = Math.random() > 0.45;
      items.push({ id: `p${i}`, dx, dy, sz, col, dur, del, isCircle, type: "particle" });
    }
    // Chunk debris
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * 360;
      const dist = 30 + Math.random() * 65;
      const dx = Math.cos((angle * Math.PI) / 180) * dist;
      const dy = Math.sin((angle * Math.PI) / 180) * dist;
      const sz = 8 + Math.random() * 14;
      const col = ["#ffe03a", "#ffd000", "#ffbb00", "#ffffff"][
        Math.floor(Math.random() * 4)
      ];
      const rot = Math.random() * 360;
      items.push({ id: `c${i}`, dx, dy, sz, col, dur: "1.0", del: "0.04", isCircle: false, type: "chunk", rot });
    }
    return items;
  }, []);

  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
      {/* Flash burst */}
      <div
        className="burst"
        style={{ left: cx - 85, top: cy - 85, width: 170, height: 170 }}
      >
        <svg width="170" height="170" viewBox="0 0 170 170">
          <circle cx="85" cy="85" r="80" fill="#ffe03a" opacity="0.92" />
          <circle cx="85" cy="85" r="60" fill="#ffbb00" />
          <circle cx="85" cy="85" r="38" fill="#ffffff" />
          <circle cx="85" cy="85" r="20" fill="#ffe88a" />
        </svg>
      </div>

      {/* Particles */}
      {particles.map(({ id, dx, dy, sz, col, dur, del, isCircle, type, rot }) => (
        <div
          key={id}
          className="particle"
          style={{
            left: cx - sz / 2,
            top: cy - sz / 2,
            width: sz,
            height: sz,
            background: col,
            borderRadius: isCircle ? "50%" : "3px",
            transform: type === "chunk" ? `rotate(${rot}deg)` : undefined,
            "--dx": `${dx}px`,
            "--dy": `${dy}px`,
            "--pdur": `${dur}s`,
            "--pdel": `${del}s`,
          }}
        />
      ))}
    </div>
  );
}
