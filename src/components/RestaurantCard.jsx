import React from 'react';
import { Star, Clock, Users, ArrowRight } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import StatusBadge from './StatusBadge';
import ProgressBar from './ProgressBar';
import { getCampusRating } from '../data/restaurants';
import { formatINR } from '../utils/formatters';

export default function RestaurantCard({ restaurant, campusId, batch, onViewMenu, onQuickOrder }) {
  const rating = getCampusRating(restaurant, campusId);
  const orderCount = batch?.orderCount || 0;
  const threshold = batch?.threshold || 20;
  const progressPct = batch?.progressPct || 0;
  const status = batch?.displayStatus || 'building';
  const remaining = Math.max(0, threshold - orderCount);
  const isLocked = ['preparing', 'ready', 'dispatched', 'completed'].includes(status);
  const lockedLabel =
    status === 'preparing'
      ? 'Prep started'
      : status === 'ready'
      ? 'Batch packed'
      : status === 'dispatched'
      ? 'Dispatched'
      : 'Window closed';

  return (
    <article className="rest-card">
      <div className="rest-media">
        <ImageWithFallback
          src={restaurant.image}
          alt={`${restaurant.name} signature dish`}
          fallbackTitle={restaurant.name}
          fallbackAccent={restaurant.fallbackAccent}
        />
        <div className="rest-media-top">
          <StatusBadge status={status} />
          <span className="price-tag">Featured {formatINR(restaurant.startingPrice)}</span>
        </div>
      </div>

      <div className="rest-body">
        <div className="rest-title-row">
          <h3 className="rest-name">{restaurant.name}</h3>
          <span className="rating-pill" title="Illustrative campus-specific rating">
            <Star size={12} fill="currentColor" />
            {rating.overall.toFixed(1)}
          </span>
        </div>

        <div className="rest-meta">
          <span>{restaurant.cuisine}</span>
          <span>•</span>
          <span className="inline-flex-row" style={{ gap: 4 }}>
            <Clock size={12} /> ~{restaurant.prepTimeMins} mins prep
          </span>
          <span>•</span>
          <span>{rating.count} campus reviews (demo)</span>
        </div>

        <div className="rest-demand-box">
          <div className="rest-demand-top">
            <span className="inline-flex-row rest-demand-count" style={{ gap: 5 }}>
              <Users size={13} style={{ color: 'var(--accent)' }} />
              {orderCount} / {threshold} confirmed orders
            </span>
            <span className="text-xs fw-700" style={{ color: 'var(--text-secondary)' }}>
              {progressPct}%
            </span>
          </div>
          <ProgressBar value={progressPct} status={status} size="sm" />
          <div className="rest-demand-sub">
            <span>
              {batch?.isConfirmedOrLater
                ? 'Batch confirmed for this window'
                : remaining === 1
                ? 'Just 1 more order to confirm batch'
                : `${remaining} more orders needed to confirm`}
            </span>
            {batch?.overrideApproved && (
              <span style={{ color: 'var(--accent-text)', fontWeight: 600 }}>Override</span>
            )}
          </div>
        </div>

        <div className="rest-actions">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onViewMenu}>
            View menu
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={onQuickOrder}
            disabled={isLocked}
            title={isLocked ? 'Kitchen preparation has already started for this batch window' : 'Start an individual order'}
          >
            {isLocked ? lockedLabel : 'Order meal'}
            {!isLocked && <ArrowRight size={14} />}
          </button>
        </div>
      </div>
    </article>
  );
}

