import React from 'react';

export default function ProgressBar({ value = 0, status = 'building', size = 'md' }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="progress-wrap" role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100}>
      <div className={`progress-track ${size === 'sm' ? 'sm' : ''}`}>
        <div
          className={`progress-fill status-${status}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

