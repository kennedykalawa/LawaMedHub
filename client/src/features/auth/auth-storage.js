const TOKEN_KEY = 'lmh_admin_token';
const ADMIN_KEY = 'lmh_admin_user';

export function getAdminToken(storage = globalThis.localStorage) {
  try {
    return storage?.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function getStoredAdmin(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(ADMIN_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveAdminSession({ token, admin }, storage = globalThis.localStorage) {
  try {
    storage?.setItem(TOKEN_KEY, token || '');
    storage?.setItem(ADMIN_KEY, JSON.stringify(admin || null));
  } catch {
    // Ignore storage errors.
  }
}

export function clearAdminSession(storage = globalThis.localStorage) {
  try {
    storage?.removeItem(TOKEN_KEY);
    storage?.removeItem(ADMIN_KEY);
  } catch {
    // Ignore storage errors.
  }
}
