import test from 'node:test';
import assert from 'node:assert/strict';
import { registerSubAdmin, setAdminActiveStatus } from './auth.service.js';

test('registerSubAdmin rejects duplicate username with 409', async () => {
  await assert.rejects(
    () =>
      registerSubAdmin(
        { username: 'admin', password: 'password123', role: 'admin', permissions: [] },
        { findAdminByUsername: async () => ({ id: 1, username: 'admin' }) }
      ),
    /already exists/
  );
});

test('setAdminActiveStatus throws 404 when admin not found', async () => {
  await assert.rejects(
    () => setAdminActiveStatus(99, false, { updateAdminActive: async () => null }),
    /not found/
  );
});
