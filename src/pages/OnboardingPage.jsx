import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, LayoutDashboard, Users, Clock, ShieldCheck } from 'lucide-react';
import Logo from '../components/Logo';
import ImageWithFallback from '../components/ImageWithFallback';
import StatusBadge from '../components/StatusBadge';
import ProgressBar from '../components/ProgressBar';
import { CAMPUSES } from '../data/campuses';
import { useMealPool } from '../context/MealPoolContext';

export default function OnboardingPage() {
  const { profile, completeOnboarding, setMode } = useMealPool();
  const [selectedCampusId, setSelectedCampusId] = useState(profile.campusId || 'cu');
  const [studentName, setStudentName] = useState(profile.studentName || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    completeOnboarding(selectedCampusId, studentName);
  };

  return (
    <div className="onboarding-page">
      <div className="demo-strip">
        <div className="container demo-strip-inner">
          <div className="demo-strip-left">
            <span className="demo-dot" />
            <span className="demo-strip-badge">Demo Mode</span>
            <span style={{ color: '#d6cec4' }}>
              Swiggy Food for Thought 2.0 — Fictional campus pilot data, simulated ordering &amp; payments.
            </span>
          </div>
          <button
            type="button"
            className="demo-link-btn"
            onClick={() => {
              completeOnboarding(selectedCampusId, studentName);
              setMode('ops');
            }}
          >
            <LayoutDashboard size={13} />
            Preview Operations Dashboard
          </button>
        </div>
      </div>

      <header className="onboarding-topbar">
        <div className="container onboarding-topbar-inner">
          <Logo />
          <span className="demand-sim-pill">Campus Demand Aggregation Prototype</span>
        </div>
      </header>

      <main className="container" style={{ flex: 1, display: 'flex' }}>
        <div className="onboarding-grid">
          <div>
            <div className="eyebrow">
              <Users size={13} />
              Independent orders · Pooled campus demand
            </div>
            <h1 className="onboarding-title">Your campus. Your meal circle.</h1>
            <p className="onboarding-desc">
              Place your own individual order during scheduled campus meal windows. When enough students
              order from the same restaurant, the batch confirms for coordinated kitchen preparation and
              smarter campus fulfilment.
            </p>

            <form className="onboarding-card" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="campus-select" className="form-label">
                  Select your campus
                  <span className="opt">Demo options</span>
                </label>
                <select
                  id="campus-select"
                  className="form-select"
                  value={selectedCampusId}
                  onChange={(e) => setSelectedCampusId(e.target.value)}
                >
                  {CAMPUSES.map((campus) => (
                    <option key={campus.id} value={campus.id}>
                      {campus.name} — {campus.city}
                    </option>
                  ))}
                </select>
                <p className="form-hint">
                  Sample campuses for demonstration only (not confirmed Swiggy pilot partners).
                </p>
              </div>

              <div className="form-field">
                <label htmlFor="student-name" className="form-label">
                  Your name
                  <span className="opt">Optional</span>
                </label>
                <input
                  id="student-name"
                  type="text"
                  className="form-input"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g., Mehul (defaults to Demo Student)"
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg btn-full">
                Continue to MealPool
                <ArrowRight size={17} />
              </button>

              <div className="onboarding-pillars">
                <span className="pillar-item">
                  <CheckCircle2 size={14} /> Separate bills &amp; payments
                </span>
                <span className="pillar-item">
                  <Clock size={14} /> Campus-specific meal windows
                </span>
                <span className="pillar-item">
                  <ShieldCheck size={14} /> Zero real charges in demo
                </span>
              </div>
            </form>
          </div>

          <div className="onboarding-visual">
            <div className="preview-card">
              <ImageWithFallback
                src="/images/punjabi-zaika.jpg"
                alt="Freshly prepared Indian college meal bowl"
                className="preview-card-img"
                fallbackTitle="MealPool Campus Preview"
              />
              <div className="preview-card-body">
                <div className="inline-flex-row" style={{ justifyContent: 'space-between', width: '100%', marginBottom: 8 }}>
                  <div>
                    <div className="fw-700" style={{ fontSize: 16 }}>Punjabi Zaika · Lunch Loop</div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Illustrative live batch snapshot (demo)
                    </div>
                  </div>
                  <StatusBadge status="almost" />
                </div>
                <div className="inline-flex-row" style={{ justifyContent: 'space-between', width: '100%', fontSize: 12.5, marginBottom: 6 }}>
                  <span className="fw-700">23 / 25 confirmed orders</span>
                  <span style={{ color: 'var(--amber)', fontWeight: 700 }}>2 away</span>
                </div>
                <ProgressBar value={92} status="almost" size="sm" />
              </div>
            </div>

            <div className="preview-loop-stats">
              <div className="mini-stat-box">
                <div className="mini-stat-val">1-to-1</div>
                <div className="mini-stat-lbl">Independent student orders</div>
              </div>
              <div className="mini-stat-box">
                <div className="mini-stat-val">3 windows</div>
                <div className="mini-stat-lbl">Configurable per campus</div>
              </div>
              <div className="mini-stat-box">
                <div className="mini-stat-val">Live sync</div>
                <div className="mini-stat-lbl">Student ↔ Ops Dashboard</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

