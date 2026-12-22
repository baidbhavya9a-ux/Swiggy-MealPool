import React from 'react';
import { ArrowLeft, ShoppingBag, Eye, Clock, MapPin } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';
import StatusBadge from '../components/StatusBadge';
import { useMealPool } from '../context/MealPoolContext';
import { getCampusById, getWindowForCampus } from '../data/campuses';
import { getRestaurantById } from '../data/restaurants';
import { formatINR, formatShortDate, formatShortTime } from '../utils/formatters';

export default function MyOrdersPage() {
  const { myOrders, setStudentView, setActiveOrderId, getBatch, cancelDemoOrder } = useMealPool();

  const currentOrders = myOrders.filter((o) => !o.cancelled && o.forcedStatus !== 'completed');
  const pastOrders = myOrders.filter((o) => o.cancelled || o.forcedStatus === 'completed');

  const renderOrderCard = (order) => {
    const restaurant = getRestaurantById(order.restaurantId);
    const campus = getCampusById(order.campusId);
    const windowObj = getWindowForCampus(order.campusId, order.windowId);
    const batch = getBatch(order.campusId, order.restaurantId, order.windowId);
    const isPast = order.forcedStatus === 'completed';
    const status = order.cancelled ? 'cancelled' : isPast ? 'completed' : batch?.displayStatus || 'building';
    const canCancel =
      !order.cancelled &&
      !isPast &&
      !['preparing', 'ready', 'dispatched', 'completed'].includes(batch?.displayStatus || 'building');

    return (
      <div key={order.id} className="order-row-card">
        <div className="order-row-left">
          <ImageWithFallback
            src={restaurant.image}
            alt={restaurant.name}
            className="order-thumb"
            fallbackTitle={restaurant.name}
            fallbackAccent={restaurant.fallbackAccent}
          />
          <div>
            <div className="inline-flex-row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <span className="fw-700" style={{ fontSize: 16 }}>{restaurant.name}</span>
              <span className="text-xs fw-600" style={{ color: 'var(--text-muted)' }}>{order.id}</span>
            </div>
            <div className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {order.items.map((it) => `${it.quantity}× ${it.name}`).join(', ')}
            </div>
            <div className="text-xs mt-1 inline-flex-row" style={{ color: 'var(--text-muted)', flexWrap: 'wrap', gap: 10 }}>
              <span className="inline-flex-row" style={{ gap: 4 }}>
                <MapPin size={12} /> {campus.shortName}
              </span>
              <span className="inline-flex-row" style={{ gap: 4 }}>
                <Clock size={12} /> {windowObj.label}
              </span>
              <span>
                {formatShortDate(order.createdAt)}, {formatShortTime(order.createdAt)}
              </span>
            </div>
          </div>
        </div>

        <div className="order-row-right">
          <div style={{ textAlign: 'right' }}>
            <div className="fw-700" style={{ fontSize: 16 }}>{formatINR(order.total)}</div>
            <div className="mt-1">
              <StatusBadge status={status} />
            </div>
          </div>

          <div className="inline-flex-row">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setActiveOrderId(order.id);
                setStudentView('tracking');
              }}
            >
              <Eye size={14} />
              View details
            </button>
            {canCancel && (
              <button
                type="button"
                className="btn btn-danger-outline btn-sm"
                onClick={() => cancelDemoOrder(order.id)}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container page-section">
      <button type="button" className="back-link" onClick={() => setStudentView('home')}>
        <ArrowLeft size={15} />
        Back to campus meals
      </button>

      <div className="mb-3">
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>My Demo Orders</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          All orders are individual simulated records stored locally in your browser.
        </p>
      </div>

      {myOrders.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={32} style={{ color: 'var(--text-muted)', margin: '0 auto' }} />
          <h3>No demo orders yet</h3>
          <p>Browse your campus meal window and place an individual demo order to see live tracking here.</p>
          <button type="button" className="btn btn-primary mt-3" onClick={() => setStudentView('home')}>
            Explore restaurants
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <section>
            <h2 className="section-heading mb-2" style={{ fontSize: 18 }}>
              Current orders ({currentOrders.length})
            </h2>
            {currentOrders.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                No active orders right now. Place a new order from the homepage to join a batch.
              </p>
            ) : (
              <div className="orders-list">{currentOrders.map(renderOrderCard)}</div>
            )}
          </section>

          <section>
            <h2 className="section-heading mb-2" style={{ fontSize: 18 }}>
              Past &amp; cancelled demo orders ({pastOrders.length})
            </h2>
            {pastOrders.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No past orders yet.</p>
            ) : (
              <div className="orders-list">{pastOrders.map(renderOrderCard)}</div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

