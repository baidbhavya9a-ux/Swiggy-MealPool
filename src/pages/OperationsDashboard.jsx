import React, { useMemo, useState } from 'react';
import {
  ShoppingBag,
  Clock,
  Store,
  CheckCircle2,
  Hourglass,
  ChefHat,
  Truck,
  Layers,
  Eye,
  X,
  AlertTriangle,
  ShieldAlert,
  ArrowLeft,
  Info
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import ProgressBar from '../components/ProgressBar';
import { useMealPool } from '../context/MealPoolContext';
import { CAMPUSES } from '../data/campuses';
import { formatINR, formatShortTime } from '../utils/formatters';

export default function OperationsDashboard() {
  const { batches, kpis, updateBatchStage, setMode } = useMealPool();

  const [activeTab, setActiveTab] = useState('aggregation'); // aggregation | restaurant | delivery
  const [campusFilter, setCampusFilter] = useState('all');
  const [windowFilter, setWindowFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [detailBatchKey, setDetailBatchKey] = useState(null);
  const [overrideTarget, setOverrideTarget] = useState(null);
  const [overrideChecked, setOverrideChecked] = useState(false);
  const [overrideReason, setOverrideReason] = useState('');

  const filteredBatches = useMemo(() => {
    return batches.filter((b) => {
      if (campusFilter !== 'all' && b.campusId !== campusFilter) return false;
      if (windowFilter !== 'all' && b.windowId !== windowFilter) return false;
      if (statusFilter === 'confirmed' && !b.isConfirmedOrLater) return false;
      if (statusFilter === 'awaiting' && b.isConfirmedOrLater) return false;
      if (statusFilter === 'almost' && b.displayStatus !== 'almost') return false;
      return true;
    });
  }, [batches, campusFilter, statusFilter, windowFilter]);

  const restaurantBatches = useMemo(
    () => filteredBatches.filter((b) => b.isConfirmedOrLater),
    [filteredBatches]
  );

  const deliveryBatches = useMemo(
    () => filteredBatches.filter((b) => b.orderCount > 0),
    [filteredBatches]
  );

  const detailBatch = detailBatchKey ? batches.find((b) => b.key === detailBatchKey) : null;

  const renderPrimaryAction = (batch) => {
    if (batch.displayStatus === 'building' || batch.displayStatus === 'almost') {
      if (batch.thresholdMet) {
        return (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => updateBatchStage(batch.key, 'confirmed')}
          >
            Confirm batch
          </button>
        );
      }
      return (
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setOverrideTarget(batch);
            setOverrideChecked(false);
            setOverrideReason('');
          }}
        >
          Confirm (guarded)
        </button>
      );
    }
    if (batch.displayStatus === 'confirmed') {
      return (
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => updateBatchStage(batch.key, 'preparing')}
        >
          Start prep
        </button>
      );
    }
    if (batch.displayStatus === 'preparing') {
      return (
        <button
          type="button"
          className="btn btn-soft btn-sm"
          onClick={() => updateBatchStage(batch.key, 'ready')}
        >
          Mark ready
        </button>
      );
    }
    if (batch.displayStatus === 'ready') {
      return (
        <button
          type="button"
          className="btn btn-dark btn-sm"
          onClick={() => updateBatchStage(batch.key, 'dispatched')}
        >
          Simulate dispatch
        </button>
      );
    }
    if (batch.displayStatus === 'dispatched') {
      return (
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => updateBatchStage(batch.key, 'completed')}
        >
          Mark completed
        </button>
      );
    }
    return <span className="text-xs fw-600" style={{ color: 'var(--green)' }}>Done</span>;
  };

  const confirmOverride = () => {
    if (!overrideTarget || !overrideChecked) return;
    updateBatchStage(overrideTarget.key, 'confirmed', {
      overrideApproved: true,
      overrideNote: overrideReason.trim() || 'Authorised pilot override below threshold'
    });
    setOverrideTarget(null);
    setOverrideChecked(false);
    setOverrideReason('');
  };

  return (
    <div className="container page-section">
      {/* Banner */}
      <div className="ops-header-banner">
        <div>
          <div className="inline-flex-row mb-2" style={{ gap: 8 }}>
            <span
              style={{
                background: 'rgba(252,128,25,0.2)',
                color: '#ffb173',
                padding: '3px 9px',
                borderRadius: 999,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}
            >
              Simulated Internal Ops Tool
            </span>
            <span style={{ fontSize: 12, color: '#bfb5aa' }}>Live-synced with Student Experience</span>
          </div>
          <h1>MealPool Operations Dashboard</h1>
          <p>
            Manage campus-level demand aggregation grouped strictly by Campus + Restaurant + Meal Window.
          </p>
        </div>

        <button type="button" className="btn btn-secondary btn-sm" onClick={() => setMode('student')}>
          <ArrowLeft size={14} />
          Back to Student View
        </button>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-top">
            <span>Total student orders</span>
            <ShoppingBag size={15} style={{ color: 'var(--accent)' }} />
          </div>
          <div className="kpi-val">{kpis.totalStudentOrders}</div>
          <div className="kpi-foot">Simulated · excl. cancelled</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span>Active meal windows</span>
            <Clock size={15} style={{ color: 'var(--blue)' }} />
          </div>
          <div className="kpi-val">{kpis.activeMealWindows}</div>
          <div className="kpi-foot">Across {CAMPUSES.length} demo campuses</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span>Restaurants participating</span>
            <Store size={15} style={{ color: 'var(--slate)' }} />
          </div>
          <div className="kpi-val">{kpis.participatingRestaurants}</div>
          <div className="kpi-foot">Separate batch per kitchen</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span>Batches confirmed</span>
            <CheckCircle2 size={15} style={{ color: 'var(--green)' }} />
          </div>
          <div className="kpi-val" style={{ color: 'var(--green)' }}>{kpis.batchesConfirmed}</div>
          <div className="kpi-foot">of {kpis.totalBatches} demo batches</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-top">
            <span>Orders awaiting threshold</span>
            <Hourglass size={15} style={{ color: 'var(--amber)' }} />
          </div>
          <div className="kpi-val" style={{ color: 'var(--amber)' }}>{kpis.ordersAwaitingThreshold}</div>
          <div className="kpi-foot">Still building demand</div>
        </div>
      </div>

      {/* Tabs + Filters */}
      <div className="ops-tabs-bar">
        <div className="segmented-tabs" role="tablist" aria-label="Operations views">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'aggregation'}
            className={`seg-tab ${activeTab === 'aggregation' ? 'active' : ''}`}
            onClick={() => setActiveTab('aggregation')}
          >
            <Layers size={14} />
            Demand Aggregation
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'restaurant'}
            className={`seg-tab ${activeTab === 'restaurant' ? 'active' : ''}`}
            onClick={() => setActiveTab('restaurant')}
          >
            <ChefHat size={14} />
            Restaurant View ({restaurantBatches.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'delivery'}
            className={`seg-tab ${activeTab === 'delivery' ? 'active' : ''}`}
            onClick={() => setActiveTab('delivery')}
          >
            <Truck size={14} />
            Delivery Coordination
          </button>
        </div>

        <div className="ops-filters">
          <select
            className="ops-select"
            value={campusFilter}
            onChange={(e) => setCampusFilter(e.target.value)}
            aria-label="Filter by campus"
          >
            <option value="all">All campuses</option>
            {CAMPUSES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            className="ops-select"
            value={windowFilter}
            onChange={(e) => setWindowFilter(e.target.value)}
            aria-label="Filter by meal window"
          >
            <option value="all">All meal windows</option>
            <option value="lunch">Lunch</option>
            <option value="evening">Evening snacks</option>
            <option value="dinner">Dinner</option>
          </select>

          {activeTab === 'aggregation' && (
            <select
              className="ops-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by batch status"
            >
              <option value="all">All statuses</option>
              <option value="confirmed">Confirmed &amp; active</option>
              <option value="almost">Almost confirmed</option>
              <option value="awaiting">Awaiting threshold</option>
            </select>
          )}
        </div>
      </div>

      {/* TAB 1: Demand Aggregation Table */}
      {activeTab === 'aggregation' && (
        <div className="table-card">
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Campus</th>
                  <th>Restaurant</th>
                  <th>Meal window</th>
                  <th>Orders</th>
                  <th>Threshold</th>
                  <th style={{ minWidth: 150 }}>Progress</th>
                  <th>Batch status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredBatches.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>
                      No batches match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredBatches.map((batch) => {
                    const hasCurrentUserOrder = batch.orders.some((o) => o.isCurrentUser);
                    return (
                      <tr
                        key={batch.key}
                        style={hasCurrentUserOrder ? { background: '#fffaf3' } : undefined}
                      >
                        <td>
                          <div className="fw-700">{batch.campusName}</div>
                          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{batch.campusShortName}</div>
                        </td>
                        <td>
                          <div className="fw-600 inline-flex-row" style={{ gap: 6 }}>
                            {batch.restaurantName}
                            {hasCurrentUserOrder && (
                              <span
                                style={{
                                  fontSize: 10,
                                  fontWeight: 700,
                                  padding: '1px 6px',
                                  borderRadius: 999,
                                  background: 'var(--accent)',
                                  color: '#fff'
                                }}
                              >
                                Your order
                              </span>
                            )}
                          </div>
                          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{batch.restaurantCuisine}</div>
                        </td>
                        <td>
                          <div className="fw-600">{batch.windowLabel}</div>
                          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Cutoff {batch.orderCutoff}</div>
                        </td>
                        <td>
                          <span className="fw-700">{batch.orderCount}</span>
                          {batch.cancelledCount > 0 && (
                            <span className="text-xs" style={{ display: 'block', color: 'var(--red)' }}>
                              {batch.cancelledCount} cancelled (excl.)
                            </span>
                          )}
                        </td>
                        <td>{batch.threshold}</td>
                        <td>
                          <div className="inline-flex-row" style={{ width: '100%', gap: 8 }}>
                            <ProgressBar value={batch.progressPct} status={batch.displayStatus} size="sm" />
                            <span className="text-xs fw-700" style={{ minWidth: 32, textAlign: 'right' }}>
                              {batch.progressPct}%
                            </span>
                          </div>
                        </td>
                        <td>
                          <StatusBadge status={batch.displayStatus} />
                          {batch.overrideApproved && (
                            <div className="text-xs mt-1" style={{ color: 'var(--accent-text)', fontWeight: 600 }}>
                              Authorised override
                            </div>
                          )}
                        </td>
                        <td>
                          <div className="row-actions">
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setDetailBatchKey(batch.key)}
                              title="View batch demand details"
                            >
                              <Eye size={14} />
                              Details
                            </button>
                            {renderPrimaryAction(batch)}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Restaurant Kitchen View */}
      {activeTab === 'restaurant' && (
        <div>
          <div className="info-callout neutral mb-3">
            <Info size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              <strong>Restaurant preparation view (simulated):</strong> Each participating kitchen sees
              consolidated meal quantities for its own confirmed batches while every individual student
              order stays separately tagged for packing and handover. Different restaurants never share a prep batch.
            </span>
          </div>

          {restaurantBatches.length === 0 ? (
            <div className="empty-state">
              <ChefHat size={30} style={{ color: 'var(--text-muted)', margin: '0 auto' }} />
              <h3>No confirmed batches in this filter</h3>
              <p>Confirm a batch in Demand Aggregation to send consolidated prep counts to the kitchen.</p>
            </div>
          ) : (
            <div className="ops-cards-grid">
              {restaurantBatches.map((batch) => (
                <div key={batch.key} className="card">
                  <div className="inline-flex-row" style={{ justifyContent: 'space-between', width: '100%', gap: 10, flexWrap: 'wrap' }}>
                    <div>
                      <div className="fw-700" style={{ fontSize: 17 }}>{batch.restaurantName}</div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {batch.campusName} · {batch.windowLabel} ({batch.serviceWindow})
                      </div>
                    </div>
                    <StatusBadge status={batch.displayStatus} />
                  </div>

                  <div className="mt-3" style={{ display: 'flex', gap: 18, fontSize: 13 }}>
                    <div>
                      <span className="text-xs" style={{ color: 'var(--text-muted)', display: 'block' }}>Confirmed orders</span>
                      <strong style={{ fontSize: 18 }}>{batch.orderCount}</strong>
                    </div>
                    <div>
                      <span className="text-xs" style={{ color: 'var(--text-muted)', display: 'block' }}>Total meals to prep</span>
                      <strong style={{ fontSize: 18, color: 'var(--accent-text)' }}>{batch.totalMeals}</strong>
                    </div>
                    <div>
                      <span className="text-xs" style={{ color: 'var(--text-muted)', display: 'block' }}>Order value (demo)</span>
                      <strong style={{ fontSize: 18 }}>{formatINR(batch.revenueTotal)}</strong>
                    </div>
                  </div>

                  <div className="prep-tally-list">
                    {batch.itemTally.map((item) => (
                      <div key={item.id} className="prep-tally-row">
                        <span className="inline-flex-row" style={{ gap: 7 }}>
                          <span className={`veg-dot ${item.isVeg ? '' : 'nonveg'}`} />
                          <span>{item.name}</span>
                        </span>
                        <span className="qty-pill">{item.quantity}×</span>
                      </div>
                    ))}
                  </div>

                  <div
                    className="mt-3"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      paddingTop: 12,
                      borderTop: '1px solid var(--border)'
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setDetailBatchKey(batch.key)}
                    >
                      Inspect {batch.orderCount} individual order IDs
                    </button>
                    {renderPrimaryAction(batch)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Delivery Coordination */}
      {activeTab === 'delivery' && (
        <div>
          <div className="info-callout mb-3">
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>
              <strong>Simulated consolidation assessment:</strong> Real-world delivery consolidation is
              triggered only when actual road distance, rider capacity, food freshness timing and delivery
              economics make it worthwhile. Batches across different restaurants remain operationally independent.
            </span>
          </div>

          <div className="table-card">
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Campus destination</th>
                    <th>Restaurant</th>
                    <th>Meal window</th>
                    <th>Orders</th>
                    <th>Drop zone split (demo)</th>
                    <th>Consolidation</th>
                    <th>Dispatch status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveryBatches.map((batch) => (
                    <tr key={batch.key}>
                      <td>
                        <div className="fw-700">{batch.campusName}</div>
                        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{batch.serviceWindow}</div>
                      </td>
                      <td className="fw-600">{batch.restaurantName}</td>
                      <td>{batch.windowLabel}</td>
                      <td className="fw-700">{batch.orderCount}</td>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, fontSize: 12 }}>
                          {batch.zoneTally.slice(0, 2).map((z) => (
                            <span key={z.zone} style={{ color: 'var(--text-secondary)' }}>
                              {z.zone}: <strong>{z.count}</strong>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td>
                        {batch.consolidationEligible ? (
                          <span className="status-badge status-confirmed">Zone-eligible (sim)</span>
                        ) : (
                          <span className="status-badge status-building">Pending / split</span>
                        )}
                      </td>
                      <td>
                        <StatusBadge status={batch.displayStatus} />
                      </td>
                      <td>{renderPrimaryAction(batch)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Batch Detail Modal */}
      {detailBatch && (
        <div className="overlay-backdrop" onClick={() => setDetailBatchKey(null)}>
          <div className="modal-panel" style={{ maxWidth: 680 }} onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div>
                <h2 style={{ fontSize: 19, fontWeight: 800 }}>
                  {detailBatch.restaurantName} · {detailBatch.windowLabel}
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)', marginTop: 2 }}>
                  {detailBatch.campusName} · Batch key: <code>{detailBatch.key}</code>
                </p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setDetailBatchKey(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="modal-scroll-body">
              <div className="rest-demand-box">
                <div className="rest-demand-top">
                  <span className="fw-700">
                    {detailBatch.orderCount} / {detailBatch.threshold} valid orders ({detailBatch.totalMeals} total meals)
                  </span>
                  <StatusBadge status={detailBatch.displayStatus} />
                </div>
                <ProgressBar value={detailBatch.progressPct} status={detailBatch.displayStatus} size="sm" />
                {detailBatch.overrideApproved && (
                  <div className="text-xs mt-2" style={{ color: 'var(--accent-text)' }}>
                    <strong>Authorised override:</strong> {detailBatch.overrideNote}
                  </div>
                )}
              </div>

              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Aggregated kitchen prep tally</h3>
              <div className="prep-tally-list mb-3">
                {detailBatch.itemTally.map((item) => (
                  <div key={item.id} className="prep-tally-row">
                    <span className="inline-flex-row" style={{ gap: 6 }}>
                      <span className={`veg-dot ${item.isVeg ? '' : 'nonveg'}`} />
                      {item.name}
                    </span>
                    <span className="qty-pill">{item.quantity}×</span>
                  </div>
                ))}
              </div>

              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                Individual orders inside this batch ({detailBatch.orders.length})
              </h3>
              <div className="table-card">
                <div className="table-scroll">
                  <table className="data-table" style={{ minWidth: 500 }}>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Student</th>
                        <th>Items</th>
                        <th>Zone</th>
                        <th>Total</th>
                        <th>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {detailBatch.orders.length === 0 ? (
                        <tr>
                          <td colSpan={6} style={{ textAlign: 'center', padding: 20, color: 'var(--text-muted)' }}>
                            No valid orders yet in this batch.
                          </td>
                        </tr>
                      ) : (
                        detailBatch.orders.map((ord) => (
                          <tr key={ord.id} style={ord.isCurrentUser ? { background: 'var(--accent-soft)' } : undefined}>
                            <td className="fw-700">
                              {ord.id}
                              {ord.isCurrentUser && (
                                <span className="text-xs" style={{ display: 'block', color: 'var(--accent-text)' }}>
                                  You (demo)
                                </span>
                              )}
                            </td>
                            <td>{ord.studentName}</td>
                            <td>{ord.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}</td>
                            <td className="text-xs">{ord.deliveryZone}</td>
                            <td className="fw-600">{formatINR(ord.total)}</td>
                            <td className="text-xs">{formatShortTime(ord.createdAt)}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {detailBatch.cancelledOrders.length > 0 && (
                <div className="info-callout warning mt-3">
                  <Info size={15} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span>
                    {detailBatch.cancelledOrders.length} cancelled order(s) excluded from batch demand and
                    threshold count ({detailBatch.cancelledOrders.map((o) => o.id).join(', ')}).
                  </span>
                </div>
              )}
            </div>

            <div className="modal-footer-bar">
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Changes update Student Tracking immediately
              </span>
              {renderPrimaryAction(detailBatch)}
            </div>
          </div>
        </div>
      )}

      {/* Authorised Override Guard Modal */}
      {overrideTarget && (
        <div className="overlay-backdrop" onClick={() => setOverrideTarget(null)}>
          <div className="modal-panel" style={{ maxWidth: 480 }} onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <div className="inline-flex-row" style={{ gap: 8 }}>
                <ShieldAlert size={20} style={{ color: 'var(--amber)' }} />
                <h2 style={{ fontSize: 18, fontWeight: 800 }}>Threshold Not Met</h2>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOverrideTarget(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="modal-scroll-body">
              <div className="info-callout warning mb-3">
                <span>
                  <strong>{overrideTarget.restaurantName}</strong> ({overrideTarget.campusShortName} ·{' '}
                  {overrideTarget.windowLabel}) has only{' '}
                  <strong>
                    {overrideTarget.orderCount} / {overrideTarget.threshold}
                  </strong>{' '}
                  valid orders. Automatic confirmation is blocked below threshold.
                </span>
              </div>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  cursor: 'pointer',
                  fontSize: 13.5,
                  marginBottom: 14
                }}
              >
                <input
                  type="checkbox"
                  checked={overrideChecked}
                  onChange={(e) => setOverrideChecked(e.target.checked)}
                  style={{ marginTop: 3, accentColor: 'var(--accent)', width: 16, height: 16 }}
                />
                <span>
                  I authorise a manual operations override to confirm this batch below its minimum
                  threshold for this demo run.
                </span>
              </label>

              <div className="form-field" style={{ marginBottom: 0 }}>
                <label htmlFor="override-note" className="form-label">
                  Override reason <span className="opt">Optional</span>
                </label>
                <input
                  id="override-note"
                  type="text"
                  className="form-input"
                  value={overrideReason}
                  onChange={(e) => setOverrideReason(e.target.value)}
                  placeholder="e.g., Campus pilot kitchen agreed to early prep"
                />
              </div>
            </div>

            <div className="modal-footer-bar">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOverrideTarget(null)}>
                Keep building demand
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={!overrideChecked}
                onClick={confirmOverride}
              >
                Approve override &amp; confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

