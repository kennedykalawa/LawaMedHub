const HISTORY_KEY = 'lmh_recent_orders';

/**
 * Stores only non-sensitive orderNumber + trackingToken references
 * in localStorage so buyers can reopen tracking on the same browser.
 */
export function getSavedOrderRefs(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveOrderRef({ orderNumber, trackingToken }, storage = globalThis.localStorage) {
  if (!orderNumber || !trackingToken) return [];
  const current = getSavedOrderRefs(storage).filter((entry) => entry.orderNumber !== orderNumber);
  const next = [{ orderNumber, trackingToken, savedAt: new Date().toISOString() }, ...current].slice(0, 10);
  try {
    storage?.setItem(HISTORY_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota restrictions.
  }
  return next;
}
