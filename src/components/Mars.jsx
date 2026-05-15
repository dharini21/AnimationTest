export default function Mars() {
  return (
    <div className="mars-wrap" style={{ right: 42, top: 28 }}>
      <svg width="108" height="108" viewBox="0 0 108 108">
        <defs>
          <radialGradient id="marsG" cx="38%" cy="32%" r="62%">
            <stop offset="0%" stopColor="#e85030" />
            <stop offset="55%" stopColor="#c83010" />
            <stop offset="100%" stopColor="#8c1e06" />
          </radialGradient>
          <clipPath id="marsClip">
            <circle cx="54" cy="54" r="50" />
          </clipPath>
        </defs>
        <circle cx="54" cy="54" r="50" fill="url(#marsG)" />
        <g clipPath="url(#marsClip)">
          <ellipse cx="36" cy="38" rx="16" ry="11" fill="#b02808" opacity="0.55" />
          <ellipse cx="70" cy="62" rx="13" ry="8" fill="#9e2005" opacity="0.48" />
          <ellipse cx="30" cy="60" rx="9" ry="6" fill="#be3010" opacity="0.4" />
          <ellipse cx="72" cy="36" rx="10" ry="6" fill="#a82005" opacity="0.4" />
          <ellipse cx="54" cy="22" rx="20" ry="7" fill="#d84020" opacity="0.28" />
          <ellipse cx="18" cy="24" rx="9" ry="6" fill="#ff9070" opacity="0.2" />
          <ellipse cx="80" cy="20" rx="7" ry="5" fill="#ff8060" opacity="0.18" />
          {/* polar cap */}
          <ellipse cx="54" cy="10" rx="22" ry="7" fill="#ffeedd" opacity="0.35" />
          {/* highlight */}
          <ellipse cx="36" cy="28" rx="14" ry="9" fill="#ff8055" opacity="0.18" />
        </g>
        <circle cx="54" cy="54" r="50" fill="none" stroke="#ff6040" strokeWidth="1" opacity="0.2" />
      </svg>
    </div>
  );
}
