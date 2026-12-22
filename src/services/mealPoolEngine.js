import { CAMPUSES, getCampusById, getWindowForCampus } from '../data/campuses.js';
import { RESTAURANTS, getRestaurantById } from '../data/restaurants.js';

/**
 * Pure MealPool demand aggregation & batch lifecycle engine.
 *
 * Architecture boundary:
 * - Future Swiggy Food MCP integration would handle restaurant discovery,
 *   menu fetch, cart validation, order placement, and live delivery status.
 * - MealPool retains campus selection, meal window calendars, demand grouping
 *   (CAMPUS + RESTAURANT + MEAL WINDOW), threshold evaluation, batch state
 *   transitions, campus reviews, and operations tooling.
 */

export const BATCH_STAGES = [
  { id: 'building', label: 'Building demand', shortLabel: 'Building' },
  { id: 'confirmed', label: 'Batch confirmed', shortLabel: 'Confirmed' },
  { id: 'preparing', label: 'Restaurant preparing', shortLabel: 'Preparing' },
  { id: 'ready', label: 'Ready for dispatch', shortLabel: 'Ready' },
  { id: 'dispatched', label: 'Out for delivery', shortLabel: 'Dispatched' },
  { id: 'completed', label: 'Completed', shortLabel: 'Completed' }
];

export const ORDER_TIMELINE_STEPS = [
  { id: 'placed', label: 'Order placed', description: 'Individual order recorded & demo payment simulated.' },
  { id: 'queued', label: 'Added to campus demand', description: 'Grouped into your campus + restaurant + meal window.' },
  { id: 'confirmed', label: 'Batch confirmed', description: 'Demand threshold reached (or authorised override approved).' },
  { id: 'preparing', label: 'Restaurant preparing', description: 'Kitchen received consolidated meal quantities.' },
  { id: 'ready', label: 'Ready for dispatch', description: 'Orders packed and tagged individually for handover.' },
  { id: 'dispatched', label: 'Out for delivery / ready for collection', description: 'Coordinated dispatch to compatible campus drop zone.' },
  { id: 'completed', label: 'Completed', description: 'Demo order delivered / collected.' }
];

export const DEFAULT_THRESHOLD = 20;

export function makeBatchKey(campusId, restaurantId, windowId) {
  return `${campusId}__${restaurantId}__${windowId}`;
}

export function isValidBatchOrder(order) {
  return Boolean(order && !order.cancelled && order.forcedStatus !== 'completed');
}

export function computeBatchDisplayStatus(validCount, threshold, metaStage = 'building') {
  if (['preparing', 'ready', 'dispatched', 'completed'].includes(metaStage)) {
    return metaStage;
  }
  if (metaStage === 'confirmed' || validCount >= threshold) {
    return 'confirmed';
  }
  const ratio = threshold > 0 ? validCount / threshold : 0;
  if (ratio >= 0.8) {
    return 'almost';
  }
  return 'building';
}

export function getBatchStatusLabel(statusId) {
  switch (statusId) {
    case 'building':
      return 'Building demand';
    case 'almost':
      return 'Almost confirmed';
    case 'confirmed':
      return 'Batch confirmed';
    case 'preparing':
      return 'Preparing';
    case 'ready':
      return 'Ready for dispatch';
    case 'dispatched':
      return 'Out for delivery';
    case 'completed':
      return 'Completed';
    case 'cancelled':
      return 'Cancelled';
    default:
      return 'Building demand';
  }
}

export function getTrackingStepIndex(order, batch) {
  if (!order) return 0;
  if (order.cancelled) return -1;
  if (order.forcedStatus === 'completed') return 6;
  const stage = batch?.displayStatus || 'building';
  switch (stage) {
    case 'building':
    case 'almost':
      return 1; // Order placed + Added to campus demand
    case 'confirmed':
      return 2;
    case 'preparing':
      return 3;
    case 'ready':
      return 4;
    case 'dispatched':
      return 5;
    case 'completed':
      return 6;
    default:
      return 1;
  }
}

export function computeAllBatches(orders, batchMeta) {
  const map = new Map();

  // Ensure configured batches appear even if they have 0 orders
  Object.entries(batchMeta || {}).forEach(([key, meta]) => {
    const [campusId, restaurantId, windowId] = key.split('__');
    if (!campusId || !restaurantId || !windowId) return;
    map.set(key, {
      key,
      campusId,
      restaurantId,
      windowId,
      threshold: meta.threshold || DEFAULT_THRESHOLD,
      metaStage: meta.stage || 'building',
      overrideApproved: Boolean(meta.overrideApproved),
      overrideNote: meta.overrideNote || '',
      updatedAt: meta.updatedAt || null,
      orders: [],
      cancelledOrders: []
    });
  });

  // Group all orders strictly by CAMPUS + RESTAURANT + MEAL WINDOW
  orders.forEach((order) => {
    if (order.forcedStatus === 'completed') return; // Historical past order excluded from active window pool
    const key = makeBatchKey(order.campusId, order.restaurantId, order.windowId);
    if (!map.has(key)) {
      const meta = batchMeta?.[key] || {};
      map.set(key, {
        key,
        campusId: order.campusId,
        restaurantId: order.restaurantId,
        windowId: order.windowId,
        threshold: meta.threshold || DEFAULT_THRESHOLD,
        metaStage: meta.stage || 'building',
        overrideApproved: Boolean(meta.overrideApproved),
        overrideNote: meta.overrideNote || '',
        updatedAt: meta.updatedAt || null,
        orders: [],
        cancelledOrders: []
      });
    }
    const entry = map.get(key);
    if (order.cancelled) {
      entry.cancelledOrders.push(order);
    } else {
      entry.orders.push(order);
    }
  });

  const batches = Array.from(map.values()).map((entry) => {
    const campus = getCampusById(entry.campusId);
    const restaurant = getRestaurantById(entry.restaurantId);
    const windowObj = getWindowForCampus(entry.campusId, entry.windowId);
    const orderCount = entry.orders.length;
    const progressPct = entry.threshold > 0
      ? Math.min(100, Math.round((orderCount / entry.threshold) * 100))
      : 0;
    const displayStatus = computeBatchDisplayStatus(orderCount, entry.threshold, entry.metaStage);
    const isConfirmedOrLater = ['confirmed', 'preparing', 'ready', 'dispatched', 'completed'].includes(displayStatus);
    const thresholdMet = orderCount >= entry.threshold;

    // Aggregated kitchen preparation tally (keeps individual orders separately identifiable)
    const itemTallyMap = new Map();
    const zoneTallyMap = new Map();
    let totalMeals = 0;

    entry.orders.forEach((ord) => {
      const z = ord.deliveryZone || campus.deliveryZones[0];
      zoneTallyMap.set(z, (zoneTallyMap.get(z) || 0) + 1);
      ord.items.forEach((item) => {
        totalMeals += item.quantity;
        const prev = itemTallyMap.get(item.id) || { id: item.id, name: item.name, isVeg: item.isVeg, quantity: 0 };
        prev.quantity += item.quantity;
        itemTallyMap.set(item.id, prev);
      });
    });

    const itemTally = Array.from(itemTallyMap.values()).sort((a, b) => b.quantity - a.quantity);
    const zoneTally = Array.from(zoneTallyMap.entries())
      .map(([zone, count]) => ({ zone, count }))
      .sort((a, b) => b.count - a.count);

    // Simulated consolidation assessment (NOT a real routing engine)
    const topZoneCount = zoneTally[0]?.count || 0;
    const consolidationEligible = isConfirmedOrLater && topZoneCount >= 4;

    return {
      ...entry,
      campusName: campus.name,
      campusShortName: campus.shortName,
      restaurantName: restaurant.name,
      restaurantCuisine: restaurant.cuisine,
      restaurantImage: restaurant.image,
      windowLabel: windowObj.label,
      serviceWindow: windowObj.serviceWindow,
      orderCutoff: windowObj.orderCutoff,
      orderCount,
      cancelledCount: entry.cancelledOrders.length,
      totalMeals,
      remainingToThreshold: Math.max(0, entry.threshold - orderCount),
      progressPct,
      displayStatus,
      isConfirmedOrLater,
      thresholdMet,
      itemTally,
      zoneTally,
      consolidationEligible,
      revenueTotal: entry.orders.reduce((sum, o) => sum + o.total, 0)
    };
  });

  // Sort consistently: CU lunch first, then by status urgency / order count
  const campusOrder = CAMPUSES.map((c) => c.id);
  const windowOrder = ['lunch', 'evening', 'dinner'];
  const restaurantOrder = RESTAURANTS.map((r) => r.id);

  return batches.sort((a, b) => {
    const cDiff = campusOrder.indexOf(a.campusId) - campusOrder.indexOf(b.campusId);
    if (cDiff !== 0) return cDiff;
    const wDiff = windowOrder.indexOf(a.windowId) - windowOrder.indexOf(b.windowId);
    if (wDiff !== 0) return wDiff;
    return restaurantOrder.indexOf(a.restaurantId) - restaurantOrder.indexOf(b.restaurantId);
  });
}

export function computeKpis(batches) {
  const totalStudentOrders = batches.reduce((sum, b) => sum + b.orderCount, 0);
  const activeWindowsSet = new Set(batches.filter((b) => b.orderCount > 0).map((b) => `${b.campusId}_${b.windowId}`));
  const participatingRestaurantsSet = new Set(batches.filter((b) => b.orderCount > 0).map((b) => b.restaurantId));
  const batchesConfirmed = batches.filter((b) => b.isConfirmedOrLater).length;
  const ordersAwaitingThreshold = batches
    .filter((b) => !b.isConfirmedOrLater)
    .reduce((sum, b) => sum + b.orderCount, 0);

  return {
    totalStudentOrders,
    activeMealWindows: activeWindowsSet.size,
    participatingRestaurants: participatingRestaurantsSet.size,
    batchesConfirmed,
    ordersAwaitingThreshold,
    totalBatches: batches.length
  };
}

