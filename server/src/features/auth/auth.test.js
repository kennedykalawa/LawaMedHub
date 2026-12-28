import test from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import { loginAdmin } from './auth.service.js';
import { validateCreateAdminPayload, validateLoginPayload } from './auth.validation.js';

test('validateLoginPayload rejects empty credentials', () => {
  assert.throws(() => validateLoginPayload({ username: '', password: '' }), /required/);
  const valid = validateLoginPayload({ username: ' admin ', password: 'secret' });
  assert.equal(valid.username, 'admin');
});

test('validateCreateAdminPayload enforces length rules', () => {
  assert.throws(() => validateCreateAdminPayload({ username: 'ab', password: '123' }), /min 3/);
  const valid = validateCreateAdminPayload({ username: 'NurseOps', password: 'password1' });
  assert.equal(valid.username, 'nurseops');
  assert.equal(valid.role, 'admin');
});

test('loginAdmin issues JWT for valid active admin and rejects bad password', async () => {
  const passwordHash = await bcrypt.hash('correctPass', 10);
  const fakeRepo = {
    async findAdminByUsername(username) {
      if (username !== 'admin') return null;
      return { id: 1, username: 'admin', password_hash: passwordHash, role: 'super_admin', permissions: ['*'], is_active: true };
    },
  };

  const result = await loginAdmin({ username: 'admin', password: 'correctPass' }, fakeRepo);
  assert.ok(result.token);
  assert.equal(result.admin.username, 'admin');

  await assert.rejects(
    () => loginAdmin({ username: 'admin', password: 'wrong' }, fakeRepo),
    /Invalid credentials/
  );
});
