import React, { useState } from 'react';
import { X, MapPin, Clock, Users, Info, ShieldCheck, Plus, Minus } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { useMealPool } from '../context/MealPoolContext';
import { getRestaurantById } from '../data/restaurants';
import { calculateOrderTotals } from '../data/seedOrders';
import { formatINR } from '../utils/formatters';

export default function CheckoutDrawer() {
  const {
    checkoutDraft,
    setCheckoutDraft,
    activeCampus,
    activeWindow,
    getBatch,
    placeDemoOrder,
    profile
  } = useMealPool();

  const [selectedZone, setSelectedZone] = useState(activeCampus.deliveryZones[0]);

  if (!checkoutDraft) return null;

  const restaurant = getRestaurantById(checkoutDraft.restaurantId);
  const batch = getBatch(activeCampus.id, restaurant.id, activeWindow.id);
  const totals = calculateOrderTotals(checkoutDraft.items);
  const effectiveZone = activeCampus.deliveryZones.includes(selectedZone)
    ? selectedZone
    : activeCampus.deliveryZones[0];

  const updateItemQty = (itemId, delta) => {
    setCheckoutDraft((prev) => {
      if (!prev) return null;
      const updated = prev.items
        .map((it) => (it.id === itemId ? { ...it, quantity: it.quantity + delta } : it))
        .filter((it) => it.quantity > 0);
      if (updated.length === 0) return null;
      return { ...prev, items: updated };
    });
  };

  const projectedCount = (batch?.orderCount || 0) + 1;
  const threshold = batch?.threshold || 20;
  const willConfirmNow = !batch?.isConfirmedOrLater && projectedCount >= threshold;

  const handleConfirmOrder = () => {
    placeDemoOrder({
      restaurantId: restaurant.id,
      items: checkoutDraft.items,
      deliveryZone: effectiveZone
    });
  };

  return (
    <div
      className="overlay-backdrop drawer-mode"
      onClick={() => setCheckoutDraft(null)}
      role="dialog"
      aria-modal="true"
      aria-label="Order summary and simulated checkout"
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2 style={{ fontSize: 19, fontWeight: 800 }}>Order Summary</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>
              Individual checkout · Simulated demo payment
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setCheckoutDraft(null)}
            aria-label="Close checkout"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {/* Restaurant & Context */}
          <div className="summary-box">
            <div className="inline-flex-row" style={{ justifyContent: 'space-between', width: '100%' }}>
              <div>
                <div className="fw-700" style={{ fontSize: 15 }}>{restaurant.name}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{restaurant.cuisine}</div>
              </div>
              <StatusBadge status={batch?.displayStatus || 'building'} />
            </div>

            <div className="mt-3" style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, color: 'var(--text-secondary)' }}>
              <div className="inline-flex-row">
                <MapPin size={14} style={{ color: 'var(--accent)' }} />
                <span>{activeCampus.name}</span>
              </div>
              <div className="inline-flex-row">
                <Clock size={14} style={{ color: 'var(--accent)' }} />
                <span>{activeWindow.label} ({activeWindow.serviceWindow})</span>
              </div>
              <div className="inline-flex-row">
                <Users size={14} style={{ color: 'var(--accent)' }} />
                <span>
                  Demand after this order: <strong>{projectedCount} / {threshold}</strong>
                  {willConfirmNow ? ' — will confirm batch!' : ''}
                </span>
              </div>
            </div>
          </div>

          {/* Individual order explanation */}
          <div className="info-callout">
            <Info size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              <strong>Individual order, pooled demand:</strong> You are placing and paying for{' '}
              <em>only your own meal</em> ({profile.studentName || 'Demo Student'}). No shared cart or bill splitting.
            </span>
          </div>

          {/* Delivery Zone */}
          <div>
            <label htmlFor="delivery-zone-select" className="form-label">
              Campus drop / collection zone
              <span className="opt">Simulated</span>
            </label>
            <select
              id="delivery-zone-select"
              className="form-select"
              value={effectiveZone}
              onChange={(e) => setSelectedZone(e.target.value)}
            >
              {activeCampus.deliveryZones.map((zone) => (
                <option key={zone} value={zone}>{zone}</option>
              ))}
            </select>
            <p className="form-hint">
              Consolidation happens only when routes, timing and destinations make operational sense.
            </p>
          </div>

          {/* Items */}
          <div className="summary-box">
            <div className="fw-700 text-sm mb-2">Your selected items</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {checkoutDraft.items.map((item) => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div className="inline-flex-row" style={{ gap: 6 }}>
                      <span className={`veg-dot ${item.isVeg ? '' : 'nonveg'}`} />
                      <span className="text-sm fw-600">{item.name}</span>
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>
                      {formatINR(item.price)} each
                    </div>
                  </div>
                  <div className="qty-control" style={{ height: 30 }}>
                    <button type="button" className="qty-btn" style={{ width: 22, height: 22 }} onClick={() => updateItemQty(item.id, -1)} aria-label="Decrease">
                      <Minus size={12} />
                    </button>
                    <span className="qty-val" style={{ fontSize: 12 }}>{item.quantity}</span>
                    <button type="button" className="qty-btn" style={{ width: 22, height: 22 }} onClick={() => updateItemQty(item.id, 1)} aria-label="Increase">
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="fw-700 text-sm" style={{ minWidth: 50, textAlign: 'right' }}>
                    {formatINR(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bill Breakdown */}
          <div className="summary-box">
            <div className="fw-700 text-sm mb-2">Demo bill breakdown</div>
            <div className="summary-line">
              <span>Item subtotal</span>
              <span>{formatINR(totals.subtotal)}</span>
            </div>
            <div className="summary-line">
              <span>Demo delivery charge (indicative)</span>
              <span>{formatINR(totals.deliveryFee)}</span>
            </div>
            <div className="summary-line">
              <span>Demo platform / handling fee</span>
              <span>{formatINR(totals.platformFee)}</span>
            </div>
            <div className="summary-line">
              <span>Illustrative GST (5% on items)</span>
              <span>{formatINR(totals.gstAmount)}</span>
            </div>
            <div className="summary-line total">
              <span>Total payable (simulated)</span>
              <span>{formatINR(totals.total)}</span>
            </div>
            <p className="text-xs mt-2" style={{ color: 'var(--text-muted)', lineHeight: 1.4 }}>
              No guaranteed savings or free delivery claimed. Taxes still apply in real food ordering.
              This prototype does not charge real money.
            </p>
          </div>
        </div>

        <div className="drawer-footer">
          <button type="button" className="btn btn-primary btn-lg btn-full" onClick={handleConfirmOrder}>
            Simulate payment / Place demo order · {formatINR(totals.total)}
          </button>
          <div className="inline-flex-row text-xs mt-2" style={{ justifyContent: 'center', width: '100%', color: 'var(--text-muted)' }}>
            <ShieldCheck size={13} />
            <span>Demo transaction only — stored locally in your browser</span>
          </div>
        </div>
      </div>
    </div>
  );
}

