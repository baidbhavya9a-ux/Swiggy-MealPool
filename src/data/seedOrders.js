import { RESTAURANTS } from './restaurants.js';
import { CAMPUSES } from './campuses.js';

// Deterministic batch definitions: CAMPUS + RESTAURANT + MEAL WINDOW
// Complete coverage across all 4 supported campuses × 3 meal windows (60 batches).
// Every value is purely fictional illustrative demo data — NOT real Swiggy metrics.
export const SEED_BATCH_CONFIGS = [
  // ── 1. Chandigarh University (Primary Demo Showcase) ─────────────────────────
  // Lunch (6 restaurants)
  { campusId: 'cu', restaurantId: 'campus-kitchen', windowId: 'lunch', threshold: 25, initialOrders: 18, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'punjabi-zaika', windowId: 'lunch', threshold: 25, initialOrders: 23, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'south-bowl', windowId: 'lunch', threshold: 25, initialOrders: 25, initialStage: 'confirmed' },
  { campusId: 'cu', restaurantId: 'wrap-station', windowId: 'lunch', threshold: 20, initialOrders: 14, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'meal-box', windowId: 'lunch', threshold: 25, initialOrders: 21, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'chai-crumbs', windowId: 'lunch', threshold: 15, initialOrders: 10, initialStage: 'building' },
  // Evening snacks (3 snack-ready restaurants)
  { campusId: 'cu', restaurantId: 'south-bowl', windowId: 'evening', threshold: 15, initialOrders: 9, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'wrap-station', windowId: 'evening', threshold: 20, initialOrders: 20, initialStage: 'preparing' },
  { campusId: 'cu', restaurantId: 'chai-crumbs', windowId: 'evening', threshold: 20, initialOrders: 18, initialStage: 'building' },
  // Dinner (6 restaurants)
  { campusId: 'cu', restaurantId: 'campus-kitchen', windowId: 'dinner', threshold: 25, initialOrders: 16, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'punjabi-zaika', windowId: 'dinner', threshold: 25, initialOrders: 25, initialStage: 'ready' },
  { campusId: 'cu', restaurantId: 'south-bowl', windowId: 'dinner', threshold: 18, initialOrders: 7, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'wrap-station', windowId: 'dinner', threshold: 20, initialOrders: 11, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'meal-box', windowId: 'dinner', threshold: 20, initialOrders: 12, initialStage: 'building' },
  { campusId: 'cu', restaurantId: 'chai-crumbs', windowId: 'dinner', threshold: 15, initialOrders: 5, initialStage: 'building' },

  // ── 2. Panjab University (Sector 14 · moderate campus thresholds) ────────────
  // Lunch (6 restaurants)
  { campusId: 'pu', restaurantId: 'campus-kitchen', windowId: 'lunch', threshold: 20, initialOrders: 19, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'punjabi-zaika', windowId: 'lunch', threshold: 20, initialOrders: 20, initialStage: 'confirmed' },
  { campusId: 'pu', restaurantId: 'south-bowl', windowId: 'lunch', threshold: 20, initialOrders: 14, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'wrap-station', windowId: 'lunch', threshold: 20, initialOrders: 11, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'meal-box', windowId: 'lunch', threshold: 20, initialOrders: 15, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'chai-crumbs', windowId: 'lunch', threshold: 15, initialOrders: 8, initialStage: 'building' },
  // Evening snacks (3 snack-ready restaurants)
  { campusId: 'pu', restaurantId: 'south-bowl', windowId: 'evening', threshold: 15, initialOrders: 15, initialStage: 'confirmed' },
  { campusId: 'pu', restaurantId: 'wrap-station', windowId: 'evening', threshold: 18, initialOrders: 12, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'chai-crumbs', windowId: 'evening', threshold: 18, initialOrders: 16, initialStage: 'building' },
  // Dinner (6 restaurants)
  { campusId: 'pu', restaurantId: 'campus-kitchen', windowId: 'dinner', threshold: 20, initialOrders: 13, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'punjabi-zaika', windowId: 'dinner', threshold: 20, initialOrders: 17, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'south-bowl', windowId: 'dinner', threshold: 16, initialOrders: 9, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'wrap-station', windowId: 'dinner', threshold: 18, initialOrders: 14, initialStage: 'building' },
  { campusId: 'pu', restaurantId: 'meal-box', windowId: 'dinner', threshold: 20, initialOrders: 20, initialStage: 'dispatched' },
  { campusId: 'pu', restaurantId: 'chai-crumbs', windowId: 'dinner', threshold: 15, initialOrders: 6, initialStage: 'building' },

  // ── 3. Lovely Professional University (High-volume residential blocks) ───────
  // Lunch (6 restaurants)
  { campusId: 'lpu', restaurantId: 'campus-kitchen', windowId: 'lunch', threshold: 25, initialOrders: 22, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'punjabi-zaika', windowId: 'lunch', threshold: 25, initialOrders: 16, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'south-bowl', windowId: 'lunch', threshold: 20, initialOrders: 12, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'wrap-station', windowId: 'lunch', threshold: 25, initialOrders: 25, initialStage: 'confirmed' },
  { campusId: 'lpu', restaurantId: 'meal-box', windowId: 'lunch', threshold: 20, initialOrders: 10, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'chai-crumbs', windowId: 'lunch', threshold: 18, initialOrders: 14, initialStage: 'building' },
  // Evening snacks (3 snack-ready restaurants)
  { campusId: 'lpu', restaurantId: 'south-bowl', windowId: 'evening', threshold: 18, initialOrders: 11, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'wrap-station', windowId: 'evening', threshold: 24, initialOrders: 24, initialStage: 'preparing' },
  { campusId: 'lpu', restaurantId: 'chai-crumbs', windowId: 'evening', threshold: 22, initialOrders: 19, initialStage: 'building' },
  // Dinner (6 restaurants)
  { campusId: 'lpu', restaurantId: 'campus-kitchen', windowId: 'dinner', threshold: 25, initialOrders: 17, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'punjabi-zaika', windowId: 'dinner', threshold: 26, initialOrders: 26, initialStage: 'confirmed' },
  { campusId: 'lpu', restaurantId: 'south-bowl', windowId: 'dinner', threshold: 18, initialOrders: 8, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'wrap-station', windowId: 'dinner', threshold: 25, initialOrders: 21, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'meal-box', windowId: 'dinner', threshold: 22, initialOrders: 15, initialStage: 'building' },
  { campusId: 'lpu', restaurantId: 'chai-crumbs', windowId: 'dinner', threshold: 16, initialOrders: 7, initialStage: 'building' },

  // ── 4. University of Calcutta (Distinct Kolkata Campus Ecosystem) ────────────
  // Lunch (5 campus-specific restaurants)
  { campusId: 'ucal', restaurantId: 'kolkata-kitchen', windowId: 'lunch', threshold: 25, initialOrders: 17, initialStage: 'building' },
  { campusId: 'ucal', restaurantId: 'roll-express', windowId: 'lunch', threshold: 25, initialOrders: 23, initialStage: 'building' },
  { campusId: 'ucal', restaurantId: 'bengal-bites', windowId: 'lunch', threshold: 25, initialOrders: 25, initialStage: 'confirmed' },
  { campusId: 'ucal', restaurantId: 'biryani-junction', windowId: 'lunch', threshold: 20, initialOrders: 11, initialStage: 'building' },
  { campusId: 'ucal', restaurantId: 'chai-crumbs-ucal', windowId: 'lunch', threshold: 20, initialOrders: 14, initialStage: 'building' },
  // Evening snacks (2 Kolkata snack/roll restaurants)
  { campusId: 'ucal', restaurantId: 'roll-express', windowId: 'evening', threshold: 20, initialOrders: 16, initialStage: 'building' },
  { campusId: 'ucal', restaurantId: 'chai-crumbs-ucal', windowId: 'evening', threshold: 18, initialOrders: 18, initialStage: 'confirmed' },
  // Dinner (5 campus-specific restaurants)
  { campusId: 'ucal', restaurantId: 'kolkata-kitchen', windowId: 'dinner', threshold: 20, initialOrders: 14, initialStage: 'building' },
  { campusId: 'ucal', restaurantId: 'roll-express', windowId: 'dinner', threshold: 24, initialOrders: 20, initialStage: 'building' },
  { campusId: 'ucal', restaurantId: 'bengal-bites', windowId: 'dinner', threshold: 18, initialOrders: 18, initialStage: 'preparing' },
  { campusId: 'ucal', restaurantId: 'biryani-junction', windowId: 'dinner', threshold: 22, initialOrders: 19, initialStage: 'building' },
  { campusId: 'ucal', restaurantId: 'chai-crumbs-ucal', windowId: 'dinner', threshold: 15, initialOrders: 7, initialStage: 'building' }
];

const DEMO_STUDENT_NAMES = [
  'Aarav Sharma', 'Riya Verma', 'Kabir Nair', 'Ananya Gupta', 'Rohan Mehta',
  'Sneha Patel', 'Vikram Joshi', 'Megha Das', 'Aditya Rao', 'Neha Kulkarni',
  'Siddharth Jain', 'Ishita Kapoor', 'Arjun Singh', 'Tanvi Malhotra', 'Karan Gill',
  'Priya Banerjee', 'Devansh Mishra', 'Pooja Yadav', 'Nikhil Bansal', 'Simran Kaur',
  'Harsh Vardhan', 'Kavya Reddy', 'Pranav Iyer', 'Divya Menon', 'Manav Khanna'
];

export const DEFAULT_DEMO_CHARGES = {
  deliveryFee: 14, // Illustrative demo delivery fee (NOT free)
  platformFee: 4,  // Illustrative platform/handling fee
  gstRate: 0.05    // Illustrative 5% GST (taxes still apply)
};

export function calculateOrderTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = items.length > 0 ? DEFAULT_DEMO_CHARGES.deliveryFee : 0;
  const platformFee = items.length > 0 ? DEFAULT_DEMO_CHARGES.platformFee : 0;
  const gstAmount = items.length > 0 ? Math.round(subtotal * DEFAULT_DEMO_CHARGES.gstRate) : 0;
  const total = subtotal + deliveryFee + platformFee + gstAmount;
  return { subtotal, deliveryFee, platformFee, gstAmount, total };
}

export function buildSeedOrders() {
  const orders = [];
  const now = Date.now();
  let seq = 1001;

  SEED_BATCH_CONFIGS.forEach((cfg) => {
    const restaurant = RESTAURANTS.find((r) => r.id === cfg.restaurantId);
    const campus = CAMPUSES.find((c) => c.id === cfg.campusId);
    if (!restaurant || !campus) return;

    for (let i = 0; i < cfg.initialOrders; i += 1) {
      const menuItem = restaurant.menu[i % restaurant.menu.length];
      const studentName = DEMO_STUDENT_NAMES[(seq + i) % DEMO_STUDENT_NAMES.length];
      const deliveryZone = campus.deliveryZones[i % campus.deliveryZones.length];
      const items = [
        {
          id: menuItem.id,
          name: menuItem.name,
          price: menuItem.price,
          quantity: 1,
          isVeg: menuItem.isVeg
        }
      ];
      const totals = calculateOrderTotals(items);
      const minutesAgo = Math.max(4, 95 - i * 3);

      orders.push({
        id: `MP-S${seq}`,
        studentName,
        isCurrentUser: false,
        campusId: cfg.campusId,
        restaurantId: cfg.restaurantId,
        windowId: cfg.windowId,
        deliveryZone,
        items,
        ...totals,
        cancelled: false,
        createdAt: new Date(now - minutesAgo * 60 * 1000).toISOString(),
        isDemoSeed: true
      });
      seq += 1;
    }
  });

  // Add one past completed order for the demo student so "My Orders" feels lived-in immediately
  const pastRestaurant = RESTAURANTS.find((r) => r.id === 'south-bowl');
  if (pastRestaurant) {
    const pastItems = [{
      id: pastRestaurant.menu[0].id,
      name: pastRestaurant.menu[0].name,
      price: pastRestaurant.menu[0].price,
      quantity: 1,
      isVeg: true
    }];
    const pastTotals = calculateOrderTotals(pastItems);
    orders.push({
      id: 'MP-P48210',
      studentName: 'Demo Student',
      isCurrentUser: true,
      campusId: 'cu',
      restaurantId: 'south-bowl',
      windowId: 'evening',
      deliveryZone: 'North Hostel Cluster (NC1–NC4)',
      items: pastItems,
      ...pastTotals,
      cancelled: false,
      forcedStatus: 'completed',
      createdAt: new Date(now - 26 * 60 * 60 * 1000).toISOString(),
      isDemoSeed: true
    });
  }

  return orders;
}

export function buildSeedBatchMeta() {
  const meta = {};
  SEED_BATCH_CONFIGS.forEach((cfg) => {
    const key = `${cfg.campusId}__${cfg.restaurantId}__${cfg.windowId}`;
    meta[key] = {
      threshold: cfg.threshold,
      stage: cfg.initialStage, // building | confirmed | preparing | ready | dispatched | completed
      overrideApproved: false,
      overrideNote: '',
      updatedAt: new Date().toISOString()
    };
  });
  return meta;
}

