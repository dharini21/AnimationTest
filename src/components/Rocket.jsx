export default function Rocket({ x, bottom, angle, launched }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        bottom: bottom,
        transform: `rotate(${angle}deg)`,
        transition: "none",
      }}
    >
      {/* Flame */}
      {launched && (
        <div
          style={{
            display: "block",
            position: "absolute",
            left: "50%",
            bottom: -34,
          }}
        >
          <div
            className="flame-anim"
            style={{ transform: "translateX(-50%)", transformOrigin: "top center" }}
          >
            <svg width="38" height="48" viewBox="0 0 38 48">
              <ellipse cx="19" cy="11" rx="12" ry="12" fill="#ff5500" opacity="0.95" />
              <ellipse cx="19" cy="22" rx="10" ry="16" fill="#ff8800" opacity="0.9" />
              <ellipse cx="19" cy="30" rx="7" ry="13" fill="#ffcc00" opacity="0.88" />
              <ellipse cx="19" cy="15" rx="5" ry="9" fill="#fff176" opacity="0.76" />
              <ellipse cx="11" cy="20" rx="5" ry="11" fill="#ff3300" opacity="0.5" />
              <ellipse cx="27" cy="20" rx="5" ry="11" fill="#ff3300" opacity="0.5" />
              <ellipse cx="19" cy="40" rx="3" ry="7" fill="#ff9900" opacity="0.38" />
            </svg>
          </div>
        </div>
      )}

      {/* Rocket body */}
      <svg width="52" height="78" viewBox="0 0 52 78">
        {/* Body */}
        <path
          d="M26,4 C29,4 38,18 40,34 L40,60 L12,60 L12,34 C14,18 23,4 26,4 Z"
          fill="#f5f5f5"
        />
        <path
          d="M26,4 C23,4 14,18 12,34 L12,60 L26,60 L26,4 Z"
          fill="#dcdcdc"
        />
        {/* Nose cone */}
        <ellipse cx="26" cy="5" rx="7" ry="6" fill="#e03535" />
        {/* Left fin */}
        <polygon points="12,48 2,66 12,60" fill="#e03535" />
        {/* Right fin */}
        <polygon points="40,48 50,66 40,60" fill="#e03535" />
        {/* Window */}
        <rect x="19" y="30" width="14" height="12" rx="4" fill="#55bbff" opacity="0.9" />
        <rect x="21" y="32" width="9" height="7" rx="2" fill="#99ddff" opacity="0.55" />
        {/* Engine */}
        <rect x="19" y="52" width="14" height="5" rx="2" fill="#cccccc" />
        <rect x="20.5" y="53" width="11" height="3" rx="1.5" fill="#aaaaaa" />
      </svg>
    </div>
  );
}
