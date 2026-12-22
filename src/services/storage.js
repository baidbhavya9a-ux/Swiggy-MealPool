const STORAGE_KEY = 'swiggy_mealpool_prototype_v3';
const SCHEMA_VERSION = 3;

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || parsed.version !== SCHEMA_VERSION) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    const payload = JSON.stringify({
      ...state,
      version: SCHEMA_VERSION,
      savedAt: new Date().toISOString()
    });
    window.localStorage.setItem(STORAGE_KEY, payload);
    return true;
  } catch {
    return false;
  }
}

export function clearState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

