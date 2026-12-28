import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearAdminSession,
  getAdminToken,
  getStoredAdmin,
  saveAdminSession,
} from './auth-storage.js';

test('saveAdminSession and clearAdminSession manage admin JWT state', () => {
  const map = new Map();
  const storage = {
    getItem: (k) => map.get(k) || null,
    setItem: (k, v) => map.set(k, v),
    removeItem: (k) => map.delete(k),
  };

  saveAdminSession({ token: 'jwt_123', admin: { username: 'admin', role: 'super_admin' } }, storage);
  assert.equal(getAdminToken(storage), 'jwt_123');
  assert.equal(getStoredAdmin(storage).username, 'admin');

  clearAdminSession(storage);
  assert.equal(getAdminToken(storage), '');
  assert.equal(getStoredAdmin(storage), null);
});
