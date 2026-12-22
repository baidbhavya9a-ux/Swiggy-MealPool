import React from 'react';
import { getBatchStatusLabel } from '../services/mealPoolEngine';

export default function StatusBadge({ status, label }) {
  const safeStatus = status || 'building';
  return (
    <span className={`status-badge status-${safeStatus}`}>
      <span className="dot" aria-hidden="true" />
      {label || getBatchStatusLabel(safeStatus)}
    </span>
  );
}

