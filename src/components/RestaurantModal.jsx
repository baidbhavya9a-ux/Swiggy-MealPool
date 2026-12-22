import React, { useMemo, useState } from 'react';
import { X, Star, Clock, Users, Plus, Minus, Info, ShieldCheck, ArrowRight } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import StatusBadge from './StatusBadge';
import ProgressBar from './ProgressBar';
import { useMealPool } from '../context/MealPoolContext';
import { getCampusRating, getRestaurantById } from '../data/restaurants';
import { formatINR } from '../utils/formatters';

export default function RestaurantModal() {
  const {
    selectedRestaurantId,
    setSelectedRestaurantId,
    activeCampus,
    activeWindow,
    getBatch,
    setCheckoutDraft
  } = useMealPool();

  const [tab, setTab] = useState('menu');
  const [quantities, setQuantities] = useState({});

  const restaurant = selectedRestaurantId ? getRestaurantById(selectedRestaurantId) : null;
  const batch = restaurant ? getBatch(activeCampus.id, restaurant.id, activeWindow.id) : null;
  const rating = restaurant ? getCampusRating(restaurant, activeCampus.id) : null;
  const isBatchLocked = ['preparing', 'ready', 'dispatched', 'completed'].includes(batch?.displayStatus || 'building');

  const selectedItems = useMemo(() => {
    if (!restaurant) return [];
    return restaurant.menu
      .map((item) => ({ ...item, quantity: quantities[item.id] || 0 }))
      .filter((item) => item.quantity > 0);
  }, [quantities, restaurant]);

  const itemCount = selectedItems.reduce((sum, it) => sum + it.quantity, 0);
  const subtotal = selectedItems.reduce((sum, it) => sum + it.price * it.quantity, 0);

  if (!restaurant) return null;

  const closeModal = () => {
    setSelectedRestaurantId(null);
    setQuantities({});
    setTab('menu');
  };

  const adjustQty = (itemId, delta) => {
    setQuantities((prev) => {
      const next = Math.max(0, (prev[itemId] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: next };
    });
  };

  const handleProceedCheckout = () => {
    if (selectedItems.length === 0) return;
    setCheckoutDraft({
      restaurantId: restaurant.id,
      items: selectedItems
    });
    setSelectedRestaurantId(null);
    setQuantities({});
    setTab('menu');
  };

  const dims = [
    { label: 'Food quality', val: rating.foodQuality },
    { label: 'Portion size', val: rating.portionSize },
    { label: 'Value for money', val: rating.valueForMoney },
    { label: 'Preparation consistency', val: rating.consistency },
    { label: 'Collection / delivery punctuality', val: rating.punctuality }
  ];

  return (
    <div className="overlay-backdrop" onClick={closeModal} role="dialog" aria-modal="true" aria-label={restaurant.name}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="rest-modal-hero">
          <ImageWithFallback
            src={restaurant.image}
            alt={restaurant.name}
            fallbackTitle={restaurant.name}
            fallbackAccent={restaurant.fallbackAccent}
          />
          <div className="rest-modal-hero-scrim">
            <div className="inline-flex-row mb-2" style={{ flexWrap: 'wrap' }}>
              <StatusBadge status={batch?.displayStatus || 'building'} />
              <span
                style={{
                  background: 'rgba(255,255,255,0.18)',
                  color: '#fff',
                  padding: '3px 9px',
                  borderRadius: 999,
                  fontSize: 11.5,
                  fontWeight: 600
                }}
              >
                {activeCampus.shortName} · {activeWindow.label}
              </span>
            </div>
            <h2>{restaurant.name}</h2>
            <div
              className="inline-flex-row text-sm"
              style={{ color: 'rgba(255,255,255,0.88)', marginTop: 4, flexWrap: 'wrap', gap: 10 }}
            >
              <span>{restaurant.cuisine}</span>
              <span>•</span>
              <span>{restaurant.priceRange}</span>
              <span>•</span>
              <span className="inline-flex-row" style={{ gap: 4 }}>
                <Clock size={13} /> ~{restaurant.prepTimeMins} min prep
              </span>
              <span>•</span>
              <span className="inline-flex-row" style={{ gap: 4, color: '#86efac', fontWeight: 700 }}>
                <Star size={13} fill="currentColor" /> {rating.overall.toFixed(1)}
              </span>
            </div>
          </div>
          <button type="button" className="modal-close-fab" onClick={closeModal} aria-label="Close restaurant modal">
            <X size={18} />
          </button>
        </div>

        <div className="modal-scroll-body">
          {/* Batch Status Banner */}
          <div className="rest-demand-box" style={{ marginBottom: 18 }}>
            <div className="rest-demand-top">
              <span className="inline-flex-row rest-demand-count" style={{ gap: 6 }}>
                <Users size={14} style={{ color: 'var(--accent)' }} />
                {batch?.orderCount || 0} / {batch?.threshold || 20} confirmed campus orders in {activeWindow.label}
              </span>
              <span className="text-xs fw-700" style={{ color: 'var(--text-secondary)' }}>
                {batch?.progressPct || 0}%
              </span>
            </div>
            <ProgressBar value={batch?.progressPct || 0} status={batch?.displayStatus || 'building'} size="sm" />
            <div className="rest-demand-sub">
              <span>
                {batch?.isConfirmedOrLater
                  ? 'Batch is confirmed! Your individual order joins this kitchen run.'
                  : `${batch?.remainingToThreshold || 0} more orders needed before batch confirmation.`}
              </span>
              <span>Cutoff {activeWindow.orderCutoff}</span>
            </div>
          </div>

          {isBatchLocked && (
            <div className="info-callout warning mb-3">
              <Info size={15} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>
                Ordering is locked because this batch is already in <strong>{batch?.displayStatus}</strong> stage.
                Switch meal windows or choose another kitchen still accepting orders.
              </span>
            </div>
          )}

          <div className="modal-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'menu'}
              className={`modal-tab ${tab === 'menu' ? 'active' : ''}`}
              onClick={() => setTab('menu')}
            >
              Individual Menu ({restaurant.menu.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'reviews'}
              className={`modal-tab ${tab === 'reviews' ? 'active' : ''}`}
              onClick={() => setTab('reviews')}
            >
              Sample Campus Reviews ({restaurant.sampleReviews.length})
            </button>
          </div>

          {tab === 'menu' ? (
            <>
              <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>
                {restaurant.shortDescription} Every item is ordered and billed individually.
              </p>

              <div className="menu-list">
                {restaurant.menu.map((item) => {
                  const qty = quantities[item.id] || 0;
                  return (
                    <div key={item.id} className="menu-item-row">
                      <div style={{ flex: 1 }}>
                        <div className="inline-flex-row" style={{ gap: 7, marginBottom: 4 }}>
                          <span className={`veg-dot ${item.isVeg ? '' : 'nonveg'}`} title={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'} />
                          {item.bestseller && (
                            <span
                              style={{
                                fontSize: 10.5,
                                fontWeight: 700,
                                color: 'var(--accent-text)',
                                background: 'var(--accent-soft)',
                                padding: '1px 7px',
                                borderRadius: 999
                              }}
                            >
                              Student pick
                            </span>
                          )}
                        </div>
                        <div className="fw-700" style={{ fontSize: 15 }}>{item.name}</div>
                        <div className="fw-700 mt-1" style={{ fontSize: 14, color: 'var(--text)' }}>
                          {formatINR(item.price)}
                        </div>
                        <p className="text-xs mt-1" style={{ color: 'var(--text-muted)', lineHeight: 1.45 }}>
                          {item.description}
                        </p>
                      </div>

                      <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                        {qty === 0 ? (
                          <button
                            type="button"
                            className="btn btn-soft btn-sm"
                            style={{ minWidth: 96 }}
                            onClick={() => adjustQty(item.id, 1)}
                          >
                            <Plus size={14} />
                            Add
                          </button>
                        ) : (
                          <div className="qty-control" aria-label={`Quantity for ${item.name}`}>
                            <button type="button" className="qty-btn" onClick={() => adjustQty(item.id, -1)} aria-label="Decrease quantity">
                              <Minus size={14} />
                            </button>
                            <span className="qty-val">{qty}</span>
                            <button type="button" className="qty-btn" onClick={() => adjustQty(item.id, 1)} aria-label="Increase quantity">
                              <Plus size={14} />
                            </button>
                          </div>
                        )}
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.serves}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div>
              <div className="info-callout neutral mb-3">
                <Info size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  <strong>Sample campus reviews (demo data):</strong> Illustrative feedback tailored to{' '}
                  {activeCampus.name}. These are fictional examples and not verified student reviews. In the
                  real product, only students with completed orders can submit reviews.
                </span>
              </div>

              <div className="review-dimensions">
                {dims.map((dim) => (
                  <div key={dim.label} className="dim-row">
                    <div className="dim-label-row">
                      <span>{dim.label}</span>
                      <span style={{ color: 'var(--green)' }}>{dim.val.toFixed(1)} / 5</span>
                    </div>
                    <ProgressBar value={(dim.val / 5) * 100} status="confirmed" size="sm" />
                  </div>
                ))}
              </div>

              {restaurant.sampleReviews.map((rev) => (
                <div key={rev.id} className="review-card">
                  <div className="review-card-top">
                    <div>
                      <div className="fw-700 text-sm">{rev.author}</div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {rev.hostel} · Ordered {rev.dish}
                      </div>
                    </div>
                    <span className="rating-pill">
                      <Star size={11} fill="currentColor" />
                      {rev.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {rev.dateLabel} · Illustrative sample entry
                  </div>
                </div>
              ))}

              <div className="inline-flex-row text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                <ShieldCheck size={14} />
                <span>Review submission locked in demo: eligible after order completion in production.</span>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer-bar">
          <div>
            {itemCount > 0 ? (
              <>
                <div className="fw-700" style={{ fontSize: 15 }}>
                  {itemCount} {itemCount === 1 ? 'item' : 'items'} · {formatINR(subtotal)}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Item subtotal before demo delivery fee &amp; GST
                </div>
              </>
            ) : (
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Select items to start your individual demo order
              </div>
            )}
          </div>
          <button
            type="button"
            className="btn btn-primary"
            disabled={itemCount === 0 || isBatchLocked}
            onClick={handleProceedCheckout}
          >
            {isBatchLocked ? 'Batch locked for this window' : 'Continue to checkout'}
            {!isBatchLocked && <ArrowRight size={15} />}
          </button>
        </div>
      </div>
    </div>
  );
}
