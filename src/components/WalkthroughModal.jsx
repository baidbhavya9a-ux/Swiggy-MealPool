import React from 'react';
import { X, ArrowRight, RotateCcw } from 'lucide-react';
import { useMealPool } from '../context/MealPoolContext';

const WALKTHROUGH_STEPS = [
  'Switch to Student Experience & pick Chandigarh University on Onboarding.',
  'Select the Lunch meal window — notice campus-specific cutoff timings.',
  'Find Punjabi Zaika (23/25 · Almost confirmed) or Campus Kitchen (18/25 · Building demand).',
  'Open a restaurant to explore individual menu pricing & Sample campus reviews.',
  'Add items and place an individual simulated order (note delivery fee + 5% GST still apply).',
  'Watch your order ID generate and live demand progress increment immediately.',
  'Switch to Operations Dashboard in the top bar.',
  'Locate the exact same Campus + Restaurant + Meal Window batch.',
  'Try confirming an under-threshold batch — see the authorised override guard.',
  'Advance a confirmed batch: Preparing → Ready for dispatch → Out for delivery → Completed.',
  'Return to Student Experience → My Orders / Track Order to see the synced timeline.'
];

export default function WalkthroughModal() {
  const { showWalkthrough, setShowWalkthrough, resetDemoData, setMode } = useMealPool();

  if (!showWalkthrough) return null;

  return (
    <div className="overlay-backdrop" onClick={() => setShowWalkthrough(false)}>
      <div className="modal-panel" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2 style={{ fontSize: 19, fontWeight: 800 }}>Judge Demo Walkthrough</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>
              Suggested 2-minute flow showing end-to-end demand aggregation
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setShowWalkthrough(false)}
            aria-label="Close walkthrough"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-scroll-body">
          <div className="info-callout mb-3">
            <span>
              <strong>Core mechanism:</strong> Independent student orders → campus-specific demand
              aggregation → restaurant batch confirmation → coordinated fulfilment.
            </span>
          </div>

          <div className="walkthrough-list">
            {WALKTHROUGH_STEPS.map((text, idx) => (
              <div key={idx} className="walkthrough-step">
                <span className="walkthrough-num">{idx + 1}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer-bar">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              resetDemoData();
              setShowWalkthrough(false);
            }}
          >
            <RotateCcw size={14} />
            Reset &amp; Start Fresh
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              setMode('ops');
              setShowWalkthrough(false);
            }}
          >
            Jump to Ops Dashboard
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

