import React from 'react';
import {
  ArrowLeft,
  Check,
  MapPin,
  Clock,
  LayoutDashboard,
  Users,
  ShoppingBag,
  AlertTriangle,
  FastForward
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import ProgressBar from '../components/ProgressBar';
import { useMealPool } from '../context/MealPoolContext';
import { getCampusById, getWindowForCampus } from '../data/campuses';
import { getRestaurantById } from '../data/restaurants';
import { getTrackingStepIndex, makeBatchKey, ORDER_TIMELINE_STEPS } from '../services/mealPoolEngine';
import { formatINR, formatShortDate, formatShortTime } from '../utils/formatters';

const NEXT_STAGE_MAP = {
  building: null,
  almost: null,
  confirmed: 'preparing',
  preparing: 'ready',
  ready: 'dispatched',
  dispatched: 'completed',
  completed: null
};

export default function OrderTrackingPage() {
  const {
    myOrders,
    activeOrderId,
    setStudentView,
    setMode,
    getBatch,
    cancelDemoOrder,
    updateBatchStage
  } = useMealPool();

  const order = myOrders.find((o) => o.id === activeOrderId) || myOrders[0];

  if (!order) {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <ShoppingBag size={32} style={{ color: 'var(--text-muted)', margin: '0 auto' }} />
          <h3>No order selected</h3>
          <p>Place a demo order from the MealPool homepage to track its live batch progress.</p>
          <button type="button" className="btn btn-primary mt-3" onClick={() => setStudentView('home')}>
            Browse campus meals
          </button>
        </div>
      </div>
    );
  }

  const campus = getCampusById(order.campusId);
  const windowObj = getWindowForCampus(order.campusId, order.windowId);
  const restaurant = getRestaurantById(order.restaurantId);
  const batch = getBatch(order.campusId, order.restaurantId, order.windowId);
  const stepIndex = getTrackingStepIndex(order, batch);
  const isPastOrder = order.forcedStatus === 'completed';
  const displayStatus = order.cancelled ? 'cancelled' : isPastOrder ? 'completed' : batch?.displayStatus || 'building';
  const canCancel =
    !order.cancelled &&
    !isPastOrder &&
    !['preparing', 'ready', 'dispatched', 'completed'].includes(batch?.displayStatus || 'building');

  const nextStage = !order.cancelled && !isPastOrder ? NEXT_STAGE_MAP[batch?.displayStatus || 'building'] : null;

  return (
    <div className="container page-section">
      <button type="button" className="back-link" onClick={() => setStudentView('home')}>
        <ArrowLeft size={15} />
        Back to campus meals
      </button>

      <div className="tracking-layout">
        {/* Left: Status Timeline */}
        <div className="card">
          <div className="inline-flex-row" style={{ justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <div className="text-xs fw-700" style={{ color: 'var(--accent-text)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Simulated Order Tracking · {order.id}
              </div>
              <h1 style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>{restaurant.name}</h1>
              <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                Placed {formatShortDate(order.createdAt)} at {formatShortTime(order.createdAt)}
              </div>
            </div>
            <StatusBadge status={displayStatus} />
          </div>

          {order.cancelled ? (
            <div className="info-callout warning mt-4">
              <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>
                This demo order was cancelled. It has been <strong>excluded</strong> from the batch demand
                count and threshold calculation.
              </span>
            </div>
          ) : (
            <div className="timeline">
              {ORDER_TIMELINE_STEPS.map((step, idx) => {
                const isDone = idx < stepIndex || (stepIndex === 6 && idx === 6);
                const isCurrent = idx === stepIndex && stepIndex < 6;
                return (
                  <div
                    key={step.id}
                    className={`timeline-step ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}`}
                  >
                    <div className="timeline-rail">
                      <span className="timeline-node">
                        {isDone ? <Check size={13} strokeWidth={3} /> : idx + 1}
                      </span>
                      {idx < ORDER_TIMELINE_STEPS.length - 1 && <span className="timeline-line" />}
                    </div>
                    <div>
                      <div className="timeline-title">{step.label}</div>
                      <div className="timeline-desc">{step.description}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Demo Sync Controls */}
          {!order.cancelled && !isPastOrder && (
            <div
              className="mt-4"
              style={{
                paddingTop: 16,
                borderTop: '1px dashed var(--border-strong)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                flexWrap: 'wrap'
              }}
            >
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Status updates are simulated and stay synced with the Operations Dashboard.
              </span>
              <div className="inline-flex-row" style={{ flexWrap: 'wrap' }}>
                {nextStage && (
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => updateBatchStage(makeBatchKey(order.campusId, order.restaurantId, order.windowId), nextStage)}
                  >
                    <FastForward size={13} />
                    Simulate next step
                  </button>
                )}
                <button type="button" className="btn btn-dark btn-sm" onClick={() => setMode('ops')}>
                  <LayoutDashboard size={13} />
                  Open in Ops Dashboard
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Order Details & Batch Progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {!isPastOrder && batch && (
            <div className="card">
              <div className="inline-flex-row" style={{ justifyContent: 'space-between', width: '100%', marginBottom: 8 }}>
                <span className="fw-700 text-sm inline-flex-row">
                  <Users size={15} style={{ color: 'var(--accent)' }} />
                  Live batch progress
                </span>
                <span className="text-xs fw-700">{batch.progressPct}%</span>
              </div>
              <div className="fw-700" style={{ fontSize: 20, marginBottom: 6 }}>
                {batch.orderCount} / {batch.threshold} orders
              </div>
              <ProgressBar value={batch.progressPct} status={batch.displayStatus} />
              <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
                {batch.isConfirmedOrLater
                  ? 'Batch confirmed. Restaurant prepares all orders together while keeping individual bags tagged.'
                  : `${batch.remainingToThreshold} more valid campus orders needed to confirm this batch.`}
              </p>
            </div>
          )}

          <div className="card">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Order Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7, fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
              <div className="inline-flex-row">
                <MapPin size={14} style={{ color: 'var(--accent)' }} />
                <span>{campus.name} · {order.deliveryZone}</span>
              </div>
              <div className="inline-flex-row">
                <Clock size={14} style={{ color: 'var(--accent)' }} />
                <span>{windowObj.label} ({windowObj.serviceWindow})</span>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {order.items.map((item) => (
                <div key={item.id} className="summary-line">
                  <span>{item.quantity} × {item.name}</span>
                  <span>{formatINR(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="summary-line" style={{ fontSize: 12.5 }}>
                <span>Demo delivery fee</span>
                <span>{formatINR(order.deliveryFee)}</span>
              </div>
              <div className="summary-line" style={{ fontSize: 12.5 }}>
                <span>Platform fee</span>
                <span>{formatINR(order.platformFee)}</span>
              </div>
              <div className="summary-line" style={{ fontSize: 12.5 }}>
                <span>Illustrative GST (5%)</span>
                <span>{formatINR(order.gstAmount)}</span>
              </div>
              <div className="summary-line total">
                <span>Total (demo)</span>
                <span>{formatINR(order.total)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
              <button type="button" className="btn btn-secondary btn-sm btn-full" onClick={() => setStudentView('orders')}>
                View all My Orders
              </button>
              {canCancel && (
                <button
                  type="button"
                  className="btn btn-danger-outline btn-sm btn-full"
                  onClick={() => cancelDemoOrder(order.id)}
                >
                  Cancel demo order (remove from batch)
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

