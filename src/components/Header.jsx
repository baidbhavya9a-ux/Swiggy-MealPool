import React, { useEffect, useRef, useState } from 'react';
import {
  MapPin,
  Clock,
  Search,
  X,
  ShoppingBag,
  User,
  LayoutDashboard,
  RotateCcw,
  Compass,
  UtensilsCrossed,
  ChevronDown,
  LogOut
} from 'lucide-react';
import Logo from './Logo';
import { useMealPool } from '../context/MealPoolContext';
import { CAMPUSES } from '../data/campuses';

export default function Header() {
  const {
    profile,
    activeCampus,
    activeWindow,
    mode,
    setMode,
    studentView,
    setStudentView,
    searchQuery,
    setSearchQuery,
    myOrders,
    switchCampus,
    openChangeCampus,
    resetDemoData,
    setShowWalkthrough
  } = useMealPool();

  const [profileOpen, setProfileOpen] = useState(false);
  const [campusOpen, setCampusOpen] = useState(false);
  const profileRef = useRef(null);
  const campusRef = useRef(null);

  const activeOrdersCount = myOrders.filter((o) => !o.cancelled && o.forcedStatus !== 'completed').length;
  const initials = (profile.studentName || 'Demo Student')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
      if (campusRef.current && !campusRef.current.contains(e.target)) setCampusOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      <div className="demo-strip">
        <div className="container demo-strip-inner">
          <div className="demo-strip-left">
            <span className="demo-dot" aria-hidden="true" />
            <span className="demo-strip-badge">Demo Mode</span>
            <span style={{ color: '#d6cec4' }}>
              Swiggy Food for Thought 2.0 prototype — all restaurants, demand counts, reviews &amp; payments are simulated.
            </span>
          </div>
          <div className="demo-strip-actions">
            <button type="button" className="demo-link-btn" onClick={() => setShowWalkthrough(true)}>
              <Compass size={13} />
              Judge Walkthrough
            </button>
            <button type="button" className="demo-link-btn" onClick={resetDemoData}>
              <RotateCcw size={13} />
              Reset Demo Data
            </button>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <div className="header-inner">
            <div className="header-left">
              <Logo
                onClick={() => {
                  setMode('student');
                  setStudentView('home');
                }}
              />

              {mode === 'student' && (
                <div className="header-context">
                  <div className="profile-menu-wrap" ref={campusRef}>
                    <button
                      type="button"
                      className="context-chip"
                      onClick={() => setCampusOpen((v) => !v)}
                      title="Switch demo campus"
                    >
                      <MapPin size={14} />
                      <span>{activeCampus.shortName}</span>
                      <ChevronDown size={13} />
                    </button>
                    {campusOpen && (
                      <div className="profile-popover" style={{ left: 0, right: 'auto' }}>
                        <div className="profile-popover-header">
                          <div className="profile-popover-name">Switch demo campus</div>
                          <div className="profile-popover-sub">Pilot sample configurations</div>
                        </div>
                        {CAMPUSES.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            className="profile-popover-item"
                            style={
                              c.id === activeCampus.id
                                ? { background: 'var(--accent-soft)', color: 'var(--accent-text)', fontWeight: 700 }
                                : undefined
                            }
                            onClick={() => {
                              switchCampus(c.id);
                              setCampusOpen(false);
                            }}
                          >
                            <MapPin size={14} />
                            <span>
                              {c.name}
                              <span style={{ display: 'block', fontSize: 11, opacity: 0.7 }}>{c.city}</span>
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <span className="context-chip muted" title={activeWindow.serviceWindow}>
                    <Clock size={14} />
                    <span>{activeWindow.label}</span>
                  </span>
                </div>
              )}
            </div>

            {mode === 'student' && studentView === 'home' && (
              <div className="header-search">
                <Search size={15} className="header-search-icon" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search restaurants or dishes..."
                  aria-label="Search restaurants or dishes"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="header-search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            )}

            <div className="header-right">
              <div className="mode-switch" role="tablist" aria-label="Experience switcher">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'student'}
                  className={`mode-switch-btn ${mode === 'student' ? 'active' : ''}`}
                  onClick={() => {
                    setMode('student');
                    if (studentView !== 'tracking' && studentView !== 'orders') {
                      setStudentView('home');
                    }
                  }}
                >
                  <UtensilsCrossed size={14} />
                  <span className="hide-xs">Student</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'ops'}
                  className={`mode-switch-btn ${mode === 'ops' ? 'active ops' : ''}`}
                  onClick={() => setMode('ops')}
                >
                  <LayoutDashboard size={14} />
                  <span className="hide-xs">Operations Dashboard</span>
                </button>
              </div>

              {mode === 'student' && (
                <button
                  type="button"
                  className={`nav-btn ${studentView === 'orders' ? 'active' : ''}`}
                  onClick={() => setStudentView('orders')}
                  title="My Orders"
                >
                  <ShoppingBag size={16} />
                  <span className="hide-xs">My Orders</span>
                  {activeOrdersCount > 0 && <span className="nav-count-badge">{activeOrdersCount}</span>}
                </button>
              )}

              <div className="profile-menu-wrap" ref={profileRef}>
                <button
                  type="button"
                  className="profile-btn"
                  onClick={() => setProfileOpen((v) => !v)}
                  aria-label="Student profile menu"
                  title={profile.studentName || 'Demo Student'}
                >
                  {initials || <User size={16} />}
                </button>

                {profileOpen && (
                  <div className="profile-popover">
                    <div className="profile-popover-header">
                      <div className="profile-popover-name">{profile.studentName || 'Demo Student'}</div>
                      <div className="profile-popover-sub">{activeCampus.name}</div>
                    </div>
                    <button
                      type="button"
                      className="profile-popover-item"
                      onClick={() => {
                        setMode('student');
                        setStudentView('orders');
                        setProfileOpen(false);
                      }}
                    >
                      <ShoppingBag size={15} />
                      My Demo Orders ({myOrders.length})
                    </button>
                    <button
                      type="button"
                      className="profile-popover-item"
                      onClick={() => {
                        openChangeCampus();
                        setProfileOpen(false);
                      }}
                    >
                      <MapPin size={15} />
                      Campus Onboarding Screen
                    </button>
                    <button
                      type="button"
                      className="profile-popover-item"
                      onClick={() => {
                        setShowWalkthrough(true);
                        setProfileOpen(false);
                      }}
                    >
                      <Compass size={15} />
                      Judge Walkthrough Guide
                    </button>
                    <button
                      type="button"
                      className="profile-popover-item danger"
                      onClick={() => {
                        resetDemoData();
                        setProfileOpen(false);
                      }}
                    >
                      <LogOut size={15} />
                      Reset Demo Data
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {mode === 'student' && studentView === 'home' && (
            <div className="mobile-search-bar">
              <div className="header-search" style={{ display: 'block', maxWidth: 'none' }}>
                <Search size={15} className="header-search-icon" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search restaurants or dishes..."
                  aria-label="Search restaurants or dishes"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="header-search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}

