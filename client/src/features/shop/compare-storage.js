const COMPARE_KEY = 'lmh_compare_ids';

export function readCompareIds(storage = globalThis.sessionStorage) {
  try {
    const raw = storage?.getItem(COMPARE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCompareIds(ids = [], storage = globalThis.sessionStorage) {
  try {
    storage?.setItem(COMPARE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota restrictions.
  }
}
