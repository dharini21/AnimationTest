import { useMemo } from "react";

export default function Stars() {
  const stars = useMemo(() => {
    return Array.from({ length: 155 }, (_, i) => {
      const x = Math.random() * 100;
      const y = 1 + Math.random() * 68;
      const sz =
        Math.random() < 0.28 ? 2.5 + Math.random() * 2.5 : 1 + Math.random() * 1.8;
      const dur = (1.1 + Math.random() * 3.2).toFixed(2) + "s";
      const del = (Math.random() * 4.5).toFixed(2) + "s";
      const isSpark = Math.random() < 0.42;
      return { id: i, x, y, sz, dur, del, isSpark };
    });
  }, []);

  return (
    <div id="star-layer">
      {stars.map(({ id, x, y, sz, dur, del, isSpark }) => {
        const rs = sz * 5.5 + 7;
        return (
          <div
            key={id}
            className="star-wrap"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <div
              className="star-dot"
              style={{
                width: sz,
                height: sz,
                left: -sz / 2,
                top: -sz / 2,
                "--dur": dur,
                "--del": del,
                boxShadow: isSpark ? `0 0 ${sz * 2.5}px #ffeebb` : "none",
              }}
            />
            {isSpark && (
              <svg
                className="star-ray"
                style={{
                  left: -rs / 2,
                  top: -rs / 2,
                  "--dur": dur,
                  "--del": del,
                  width: rs,
                  height: rs,
                }}
                viewBox="0 0 20 20"
              >
                <line x1="10" y1="0.5" x2="10" y2="19.5" stroke="white" strokeWidth="1" opacity="0.75" />
                <line x1="0.5" y1="10" x2="19.5" y2="10" stroke="white" strokeWidth="1" opacity="0.75" />
                <line x1="3" y1="3" x2="17" y2="17" stroke="white" strokeWidth="0.65" opacity="0.48" />
                <line x1="17" y1="3" x2="3" y2="17" stroke="white" strokeWidth="0.65" opacity="0.48" />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
