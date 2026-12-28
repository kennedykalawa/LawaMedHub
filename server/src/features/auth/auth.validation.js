/**
 * Validates login and sub-admin creation payloads before hitting the service layer.
 */
export function validateLoginPayload(body = {}) {
  const username = String(body.username || '').trim();
  const password = String(body.password || '');
  if (!username || !password) {
    const err = new Error('Username and password are required');
    err.status = 400;
    throw err;
  }
  return { username, password };
}

export function validateCreateAdminPayload(body = {}) {
  const username = String(body.username || '').trim().toLowerCase();
  const password = String(body.password || '');
  const role = body.role === 'super_admin' ? 'super_admin' : 'admin';
  const permissions = Array.isArray(body.permissions) ? body.permissions : [];

  if (username.length < 3 || password.length < 6) {
    const err = new Error('Username (min 3 chars) and password (min 6 chars) are required');
    err.status = 400;
    throw err;
  }

  return { username, password, role, permissions };
}
