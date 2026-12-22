import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useMealPool } from '../context/MealPoolContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useMealPool();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item ${toast.variant}`}>
          {toast.variant === 'success' && <CheckCircle2 size={17} className="toast-icon" style={{ flexShrink: 0, marginTop: 1 }} />}
          {toast.variant === 'warning' && <AlertTriangle size={17} className="toast-icon" style={{ flexShrink: 0, marginTop: 1 }} />}
          {toast.variant === 'info' && <Info size={17} className="toast-icon" style={{ flexShrink: 0, marginTop: 1 }} />}
          <span style={{ flex: 1, lineHeight: 1.4 }}>{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            style={{ color: '#bfb5aa', padding: 2 }}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

