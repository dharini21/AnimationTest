import { useMemo } from "react";

const CLOUD_SHAPES = [
  <svg key="c1" width="170" height="64" viewBox="0 0 170 64">
    <ellipse cx="58" cy="46" rx="46" ry="26" fill="white" />
    <ellipse cx="96" cy="38" rx="36" ry="24" fill="white" />
    <ellipse cx="130" cy="48" rx="30" ry="21" fill="white" />
    <ellipse cx="76" cy="27" rx="26" ry="18" fill="white" />
    <ellipse cx="108" cy="23" rx="20" ry="15" fill="white" />
  </svg>,
  <svg key="c2" width="130" height="56" viewBox="0 0 130 56">
    <ellipse cx="44" cy="40" rx="34" ry="20" fill="white" />
    <ellipse cx="76" cy="32" rx="28" ry="20" fill="white" />
    <ellipse cx="102" cy="43" rx="24" ry="17" fill="white" />
    <ellipse cx="60" cy="23" rx="20" ry="15" fill="white" />
  </svg>,
  <svg key="c3" width="150" height="60" viewBox="0 0 150 60">
    <ellipse cx="52" cy="44" rx="40" ry="23" fill="white" />
    <ellipse cx="88" cy="35" rx="32" ry="22" fill="white" />
    <ellipse cx="118" cy="46" rx="26" ry="18" fill="white" />
    <ellipse cx="70" cy="24" rx="24" ry="16" fill="white" />
  </svg>,
];

export default function Clouds() {
  const clouds = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => {
      const top = 8 + Math.random() * 44;
      const dur = 32 + Math.random() * 26;
      const del = -(Math.random() * dur);
      return { id: i, top, dur, del };
    });
  }, []);

  return (
    <div id="cloud-layer">
      {clouds.map(({ id, top, dur, del }) => (
        <div
          key={id}
          className="cloud"
          style={{ top: `${top}%`, "--cd": `${dur}s`, "--cdel": `${del}s` }}
        >
          {CLOUD_SHAPES[id % CLOUD_SHAPES.length]}
        </div>
      ))}
    </div>
  );
}
