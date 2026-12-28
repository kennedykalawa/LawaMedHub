import test from 'node:test';
import assert from 'node:assert/strict';
import { requireRole } from './auth-guard.js';

test('requireRole blocks seller with 403 and allows admin', () => {
  const guard = requireRole('admin');
  let statusCode = 0;
  const res = {
    status(c) {
      statusCode = c;
      return this;
    },
    json() {
      return this;
    },
  };

  guard({ admin: { role: 'seller' } }, res, () => {});
  assert.equal(statusCode, 403);

  let allowed = false;
  guard({ admin: { role: 'admin' } }, res, () => {
    allowed = true;
  });
  assert.equal(allowed, true);
});
