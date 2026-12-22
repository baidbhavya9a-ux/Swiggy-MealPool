import React, { useMemo, useState } from 'react';
import { Clock, Sun, Coffee, Moon, Users, Store, CheckCircle2, SearchX } from 'lucide-react';
import RestaurantCard from '../components/RestaurantCard';
import HowItWorks from '../components/HowItWorks';
import { useMealPool } from '../context/MealPoolContext';
import { getAvailableRestaurantsForWindow } from '../data/restaurants';
import { getGreeting } from '../utils/formatters';

const WINDOW_ICONS = {
  lunch: Sun,
  evening: Coffee,
  dinner: Moon
};

export default function StudentHomePage() {
  const {
    activeCampus,
    activeWindow,
    selectedWindowId,
    setSelectedWindowId,
    batches,
    searchQuery,
    setSearchQuery,
    setSelectedRestaurantId,
    setCheckoutDraft
  } = useMealPool();

  const [statusFilter, setStatusFilter] = useState('all'); // all | confirmed | almost | building

  const windowBatches = useMemo(
    () => batches.filter((b) => b.campusId === activeCampus.id && b.windowId === selectedWindowId),
    [activeCampus.id, batches, selectedWindowId]
  );

  const campusWindowOrders = useMemo(
    () => windowBatches.reduce((sum, b) => sum + b.orderCount, 0),
    [windowBatches]
  );

  const participatingRestaurants = useMemo(
    () => getAvailableRestaurantsForWindow(activeCampus.id, selectedWindowId),
    [activeCampus.id, selectedWindowId]
  );

  const confirmedBatchCount = useMemo(
    () => windowBatches.filter((b) => b.isConfirmedOrLater).length,
    [windowBatches]
  );

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return participatingRestaurants.filter((rest) => {
      const batch = windowBatches.find((b) => b.restaurantId === rest.id);
      const status = batch?.displayStatus || 'building';

      if (statusFilter === 'confirmed' && !batch?.isConfirmedOrLater) return false;
      if (statusFilter === 'almost' && status !== 'almost') return false;
      if (statusFilter === 'building' && status !== 'building') return false;

      if (!q) return true;
      const inName = rest.name.toLowerCase().includes(q);
      const inCuisine = rest.cuisine.toLowerCase().includes(q);
      const inMenu = rest.menu.some((m) => m.name.toLowerCase().includes(q));
      return inName || inCuisine || inMenu;
    });
  }, [participatingRestaurants, searchQuery, statusFilter, windowBatches]);

  const handleQuickOrder = (restaurant) => {
    const defaultItem = restaurant.menu[0];
    setCheckoutDraft({
      restaurantId: restaurant.id,
      items: [{ ...defaultItem, quantity: 1 }]
    });
  };

  return (
    <div className="container">
      {/* Hero & Meal Windows */}
      <section className="hero-section">
        <div className="hero-layout">
          <div>
            <h1 className="hero-title">{getGreeting(selectedWindowId)} What&apos;s on your meal loop?</h1>
            <p className="hero-subtitle">
              Find affordable meals with your campus community at <strong>{activeCampus.name}</strong>.
            </p>

            <div className="window-tabs" role="tablist" aria-label="Campus meal windows">
              {activeCampus.mealWindows.map((win) => {
                const Icon = WINDOW_ICONS[win.id] || Clock;
                const isActive = win.id === selectedWindowId;
                return (
                  <button
                    key={win.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`window-tab ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedWindowId(win.id);
                      setStatusFilter('all');
                    }}
                  >
                    <span className="window-tab-label">
                      <Icon size={15} />
                      {win.label}
                    </span>
                    <span className="window-tab-time">{win.serviceWindow}</span>
                  </button>
                );
              })}
            </div>

            <div className="window-cutoff-note">
              <Clock size={14} />
              <span>
                Order cutoff: <strong>{activeWindow.orderCutoff}</strong> · {activeWindow.cutoffHint}
              </span>
            </div>
          </div>

          <aside className="demand-card" aria-label="Campus demand indicator">
            <div className="demand-card-top">
              <span className="demand-card-title">{activeWindow.label} Demand Pulse</span>
              <span className="demand-sim-pill">Simulated live data</span>
            </div>

            <div className="demand-metrics">
              <div>
                <div className="demand-metric-val accent">{campusWindowOrders}</div>
                <div className="demand-metric-lbl inline-flex-row" style={{ gap: 4 }}>
                  <Users size={11} /> Student orders
                </div>
              </div>
              <div>
                <div className="demand-metric-val">{participatingRestaurants.length}</div>
                <div className="demand-metric-lbl inline-flex-row" style={{ gap: 4 }}>
                  <Store size={11} /> Restaurants
                </div>
              </div>
              <div>
                <div className="demand-metric-val green">{confirmedBatchCount}</div>
                <div className="demand-metric-lbl inline-flex-row" style={{ gap: 4 }}>
                  <CheckCircle2 size={11} /> Batches ready
                </div>
              </div>
            </div>

            <p className="demand-card-note">
              Each order stays individual, but demand groups by <strong>Campus + Restaurant + Window</strong>.
              Once a threshold is hit, the restaurant prepares the batch together.
            </p>
          </aside>
        </div>
      </section>

      {/* Toolbar & Filters */}
      <section aria-labelledby="restaurants-heading">
        <div className="section-toolbar">
          <div>
            <h2 id="restaurants-heading" className="section-heading">
              Restaurants in {activeCampus.shortName} · {activeWindow.label}
            </h2>
            <p className="section-sub">
              Showing {filteredRestaurants.length} of {participatingRestaurants.length} fictional demo kitchens · Separate batch per restaurant
            </p>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter by batch status">
            {[
              { id: 'all', label: 'All' },
              { id: 'confirmed', label: 'Batch confirmed' },
              { id: 'almost', label: 'Almost confirmed' },
              { id: 'building', label: 'Building demand' }
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                className={`filter-pill ${statusFilter === pill.id ? 'active' : ''}`}
                onClick={() => setStatusFilter(pill.id)}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="empty-state">
            <SearchX size={32} style={{ color: 'var(--text-muted)', margin: '0 auto' }} />
            <h3>No matching restaurants</h3>
            <p>
              Try clearing your search or switching the batch status filter to view all kitchens available
              during the {activeWindow.label.toLowerCase()} window.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm mt-3"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="restaurant-grid">
            {filteredRestaurants.map((restaurant) => {
              const batch = windowBatches.find((b) => b.restaurantId === restaurant.id);
              return (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  campusId={activeCampus.id}
                  batch={batch}
                  onViewMenu={() => setSelectedRestaurantId(restaurant.id)}
                  onQuickOrder={() => handleQuickOrder(restaurant)}
                />
              );
            })}
          </div>
        )}
      </section>

      <HowItWorks />
    </div>
  );
}

