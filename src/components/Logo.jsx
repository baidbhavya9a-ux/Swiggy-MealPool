import React from 'react';

export default function Logo({ onClick, size = 'md' }) {
  const iconSize = size === 'sm' ? 28 : 34;

  return (
    <button type="button" className="mp-logo" onClick={onClick} aria-label="Swiggy MealPool Home">
      <svg
        className="mp-logo-mark"
        style={{ width: iconSize, height: iconSize }}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="12" fill="#FC8019" />
        {/* Looping demand-pool rings */}
        <path
          d="M27.8 14.6A10 10 0 0 0 11 19.2"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M12.2 25.4A10 10 0 0 0 29 20.8"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Arrowheads evoking campus loop */}
        <path
          d="M24.2 11.6L28.4 14.9L24.2 16.4"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.8 28.4L11.6 25.1L15.8 23.6"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Center shared campus pin/dot */}
        <circle cx="20" cy="20" r="3.4" fill="#FFF2E6" />
      </svg>
      <span className="mp-logo-text">
        <span className="mp-logo-brand">Swiggy</span>
        <span className="mp-logo-name" style={size === 'sm' ? { fontSize: 16 } : undefined}>
          MealPool
        </span>
      </span>
    </button>
  );
}

