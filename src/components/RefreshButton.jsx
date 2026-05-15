import React, { useState } from "react";

const RefreshButton = ({ onClick }) => {
  const [spinning, setSpinning] = useState(false);

  const handleClick = () => {
    if (spinning) return;
    setSpinning(true);
    setTimeout(() => {
      setSpinning(false);
      if (onClick) onClick();
      else window.location.reload();
    }, 700);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&display=swap');

        .refresh-btn {
          font-family: 'DM Mono', monospace;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          background: #0f0f0f;
          color: #e8ff5a;
          border: 2px solid #e8ff5a;
          border-radius: 4px;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, box-shadow 0.2s;
          box-shadow: 3px 3px 0px #e8ff5a;
          user-select: none;
        }

        .refresh-btn:hover {
          background: #e8ff5a;
          color: #0f0f0f;
          box-shadow: 5px 5px 0px #b5c83a;
        }

        .refresh-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0px #e8ff5a;
        }

        .refresh-btn svg {
          width: 18px;
          height: 18px;
          transition: transform 0.7s ease;
        }

        .refresh-btn.spinning svg {
          animation: spin 0.7s linear;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>

      <button
        className={`refresh-btn${spinning ? " spinning" : ""}`}
        onClick={handleClick}
        aria-label="Refresh page"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10" />
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
        </svg>
        Refresh
      </button>
    </>
  );
};

export default RefreshButton;