import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getCampusById, getWindowForCampus } from '../data/campuses';
import { getRestaurantById } from '../data/restaurants';
import { buildSeedBatchMeta, buildSeedOrders, calculateOrderTotals } from '../data/seedOrders';
import {
  computeAllBatches,
  computeKpis,
  makeBatchKey
} from '../services/mealPoolEngine';
import { clearState, loadState, saveState } from '../services/storage';
import { generateOrderId } from '../utils/formatters';

const MealPoolContext = createContext(null);

function createInitialData() {
  const saved = loadState();
  if (saved && Array.isArray(saved.orders) && saved.batchMeta) {
    return {
      profile: saved.profile || { campusId: '', studentName: '', onboarded: false },
      orders: saved.orders,
      batchMeta: saved.batchMeta,
      selectedWindowId: saved.selectedWindowId || 'lunch',
      mode: saved.mode || 'student',
      studentView: saved.studentView || 'home',
      activeOrderId: saved.activeOrderId || null
    };
  }
  return {
    profile: { campusId: '', studentName: '', onboarded: false },
    orders: buildSeedOrders(),
    batchMeta: buildSeedBatchMeta(),
    selectedWindowId: 'lunch',
    mode: 'student',
    studentView: 'home',
    activeOrderId: null
  };
}

export function MealPoolProvider({ children }) {
  const initial = useMemo(() => createInitialData(), []);

  const [profile, setProfile] = useState(initial.profile);
  const [orders, setOrders] = useState(initial.orders);
  const [batchMeta, setBatchMeta] = useState(initial.batchMeta);
  const [selectedWindowId, setSelectedWindowId] = useState(initial.selectedWindowId);
  const [mode, setMode] = useState(initial.mode); // 'student' | 'ops'
  const [studentView, setStudentView] = useState(initial.studentView); // 'home' | 'orders' | 'tracking'
  const [activeOrderId, setActiveOrderId] = useState(initial.activeOrderId);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);
  const [checkoutDraft, setCheckoutDraft] = useState(null); // { restaurantId, items }
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Persist shared state cleanly to localStorage
  useEffect(() => {
    saveState({
      profile,
      orders,
      batchMeta,
      selectedWindowId,
      mode,
      studentView,
      activeOrderId
    });
  }, [profile, orders, batchMeta, selectedWindowId, mode, studentView, activeOrderId]);

  const addToast = useCallback((message, variant = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Derived demand aggregation (Single Source of Truth)
  const batches = useMemo(() => computeAllBatches(orders, batchMeta), [orders, batchMeta]);
  const kpis = useMemo(() => computeKpis(batches), [batches]);

  const activeCampus = useMemo(
    () => getCampusById(profile.campusId || 'cu'),
    [profile.campusId]
  );

  const activeWindow = useMemo(
    () => getWindowForCampus(activeCampus.id, selectedWindowId),
    [activeCampus.id, selectedWindowId]
  );

  const myOrders = useMemo(
    () =>
      orders
        .filter((o) => o.isCurrentUser)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [orders]
  );

  const getBatch = useCallback(
    (campusId, restaurantId, windowId) => {
      const key = makeBatchKey(campusId, restaurantId, windowId);
      return batches.find((b) => b.key === key) || null;
    },
    [batches]
  );

  const completeOnboarding = useCallback(
    (campusId, studentName) => {
      const campus = getCampusById(campusId);
      setProfile({
        campusId: campus.id,
        studentName: studentName.trim() || 'Demo Student',
        onboarded: true
      });
      setSelectedWindowId(campus.defaultWindowId || 'lunch');
      setMode('student');
      setStudentView('home');
      addToast(`Welcome to ${campus.name} MealPool (${campus.shortName})`, 'success');
    },
    [addToast]
  );

  const switchCampus = useCallback(
    (campusId) => {
      const campus = getCampusById(campusId);
      setProfile((prev) => ({ ...prev, campusId: campus.id, onboarded: true }));
      setSelectedWindowId(campus.defaultWindowId || 'lunch');
      setSelectedRestaurantId(null);
      setCheckoutDraft(null);
      setSearchQuery('');
      addToast(`Switched campus to ${campus.name}`, 'info');
    },
    [addToast]
  );

  const openChangeCampus = useCallback(() => {
    setProfile((prev) => ({ ...prev, onboarded: false }));
    setMode('student');
  }, []);

  const placeDemoOrder = useCallback(
    ({ restaurantId, items, deliveryZone }) => {
      if (!items || items.length === 0) return null;
      const campusId = profile.campusId || 'cu';
      const windowId = selectedWindowId || 'lunch';
      const campus = getCampusById(campusId);
      const restaurant = getRestaurantById(restaurantId);
      const totals = calculateOrderTotals(items);
      const orderId = generateOrderId();

      const newOrder = {
        id: orderId,
        studentName: profile.studentName || 'Demo Student',
        isCurrentUser: true,
        campusId,
        restaurantId,
        windowId,
        deliveryZone: deliveryZone || campus.deliveryZones[0],
        items: items.map((it) => ({
          id: it.id,
          name: it.name,
          price: it.price,
          quantity: it.quantity,
          isVeg: it.isVeg
        })),
        ...totals,
        cancelled: false,
        createdAt: new Date().toISOString(),
        isDemoSeed: false
      };

      const key = makeBatchKey(campusId, restaurantId, windowId);
      const existingBatch = batches.find((b) => b.key === key);
      if (existingBatch && ['preparing', 'ready', 'dispatched', 'completed'].includes(existingBatch.displayStatus)) {
        addToast('Ordering for this batch window is closed because preparation has already started.', 'warning');
        return null;
      }
      const threshold = existingBatch?.threshold || 20;
      const nextCount = (existingBatch?.orderCount || 0) + 1;
      const hitThreshold = nextCount >= threshold;

      setOrders((prev) => [newOrder, ...prev]);

      // Auto-confirm batch when threshold is reached (unless already further along)
      setBatchMeta((prev) => {
        const current = prev[key] || { threshold, stage: 'building', overrideApproved: false, overrideNote: '' };
        const shouldAutoConfirm =
          hitThreshold && !['confirmed', 'preparing', 'ready', 'dispatched', 'completed'].includes(current.stage);
        return {
          ...prev,
          [key]: {
            ...current,
            stage: shouldAutoConfirm ? 'confirmed' : current.stage,
            updatedAt: new Date().toISOString()
          }
        };
      });

      setCheckoutDraft(null);
      setSelectedRestaurantId(null);
      setActiveOrderId(orderId);
      setStudentView('tracking');

      if (hitThreshold && !existingBatch?.isConfirmedOrLater) {
        addToast(`Order ${orderId} placed! Demand hit ${nextCount}/${threshold} — batch confirmed.`, 'success');
      } else {
        addToast(`Demo order ${orderId} placed at ${restaurant.name}. Demand updated (${nextCount}/${threshold}).`, 'success');
      }
      return newOrder;
    },
    [addToast, batches, profile.campusId, profile.studentName, selectedWindowId]
  );

  const cancelDemoOrder = useCallback(
    (orderId) => {
      const target = orders.find((o) => o.id === orderId);
      if (!target || target.cancelled) return;

      const batch = getBatch(target.campusId, target.restaurantId, target.windowId);
      if (batch && ['preparing', 'ready', 'dispatched', 'completed'].includes(batch.displayStatus)) {
        addToast('Cannot cancel once the restaurant has started preparing this batch.', 'warning');
        return;
      }

      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, cancelled: true, cancelledAt: new Date().toISOString() } : o))
      );

      // Recalculate whether an auto-confirmed batch without override falls back below threshold
      const key = makeBatchKey(target.campusId, target.restaurantId, target.windowId);
      setBatchMeta((prev) => {
        const meta = prev[key];
        if (!meta) return prev;
        const remainingValid = (batch?.orderCount || 1) - 1;
        if (meta.stage === 'confirmed' && !meta.overrideApproved && remainingValid < meta.threshold) {
          return {
            ...prev,
            [key]: { ...meta, stage: 'building', updatedAt: new Date().toISOString() }
          };
        }
        return prev;
      });

      addToast(`Demo order ${orderId} cancelled and removed from batch demand count.`, 'info');
    },
    [addToast, getBatch, orders]
  );

  // Operations Dashboard lifecycle mutation — directly reflected in Student views
  const updateBatchStage = useCallback(
    (batchKey, nextStage, { overrideApproved = false, overrideNote = '' } = {}) => {
      const targetBatch = batches.find((b) => b.key === batchKey);
      if (!targetBatch) return false;

      if (nextStage === 'confirmed' && !targetBatch.thresholdMet && !overrideApproved) {
        addToast(
          `Cannot confirm yet: ${targetBatch.orderCount}/${targetBatch.threshold} orders received. Use authorised override if needed.`,
          'warning'
        );
        return false;
      }

      setBatchMeta((prev) => {
        const current = prev[batchKey] || { threshold: targetBatch.threshold, stage: 'building' };
        return {
          ...prev,
          [batchKey]: {
            ...current,
            stage: nextStage,
            overrideApproved: overrideApproved ? true : current.overrideApproved,
            overrideNote: overrideNote || current.overrideNote || '',
            updatedAt: new Date().toISOString()
          }
        };
      });

      const stageLabels = {
        building: 'Building demand',
        confirmed: 'Batch confirmed',
        preparing: 'Restaurant preparing',
        ready: 'Ready for dispatch',
        dispatched: 'Out for delivery',
        completed: 'Completed'
      };
      addToast(
        `${targetBatch.restaurantName} (${targetBatch.campusShortName} · ${targetBatch.windowLabel}) → ${stageLabels[nextStage] || nextStage}`,
        'success'
      );
      return true;
    },
    [addToast, batches]
  );

  const resetDemoData = useCallback(() => {
    clearState();
    setOrders(buildSeedOrders());
    setBatchMeta(buildSeedBatchMeta());
    setProfile({ campusId: 'cu', studentName: 'Demo Student', onboarded: true });
    setSelectedWindowId('lunch');
    setSearchQuery('');
    setSelectedRestaurantId(null);
    setCheckoutDraft(null);
    setActiveOrderId(null);
    setStudentView('home');
    setMode('student');
    addToast('Demo data reset to fresh Chandigarh University Lunch scenario.', 'info');
  }, [addToast]);

  const value = {
    profile,
    orders,
    batches,
    kpis,
    activeCampus,
    activeWindow,
    selectedWindowId,
    setSelectedWindowId,
    mode,
    setMode,
    studentView,
    setStudentView,
    activeOrderId,
    setActiveOrderId,
    searchQuery,
    setSearchQuery,
    selectedRestaurantId,
    setSelectedRestaurantId,
    checkoutDraft,
    setCheckoutDraft,
    showWalkthrough,
    setShowWalkthrough,
    myOrders,
    toasts,
    addToast,
    dismissToast,
    getBatch,
    completeOnboarding,
    switchCampus,
    openChangeCampus,
    placeDemoOrder,
    cancelDemoOrder,
    updateBatchStage,
    resetDemoData
  };

  return <MealPoolContext.Provider value={value}>{children}</MealPoolContext.Provider>;
}

export function useMealPool() {
  const ctx = useContext(MealPoolContext);
  if (!ctx) throw new Error('useMealPool must be used inside MealPoolProvider');
  return ctx;
}

