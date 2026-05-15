export default function Moon() {
  return (
    <div className="moon-wrap" style={{ left: 190, top: 48 }}>
      <svg width="148" height="142" viewBox="0 0 148 142">
        <defs>
          <radialGradient id="moonG" cx="38%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fff176" />
            <stop offset="50%" stopColor="#ffe03a" />
            <stop offset="100%" stopColor="#e6b800" />
          </radialGradient>
        </defs>
        <path
          d="M74,8 C88,6 106,13 118,26 C132,41 137,62 131,82 C125,102 108,118 88,126
             C68,134 44,128 30,114 C16,100 10,78 16,58 C24,34 44,10 74,8 Z"
          fill="url(#moonG)"
        />
        <ellipse cx="56" cy="44" rx="13" ry="11" fill="#d4a800" opacity="0.58" />
        <ellipse cx="94" cy="70" rx="10" ry="9" fill="#c89c00" opacity="0.52" />
        <ellipse cx="62" cy="84" rx="9" ry="7" fill="#d4a800" opacity="0.44" />
        <ellipse cx="104" cy="46" rx="7" ry="5" fill="#c89c00" opacity="0.4" />
        <ellipse cx="38" cy="74" rx="6" ry="5" fill="#d0a200" opacity="0.36" />
        <ellipse cx="82" cy="28" rx="5" ry="4" fill="#c89c00" opacity="0.3" />
        <ellipse cx="110" cy="90" rx="5" ry="4" fill="#c49600" opacity="0.3" />
      </svg>
    </div>
  );
}
