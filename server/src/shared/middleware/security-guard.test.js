import test from 'node:test';
import assert from 'node:assert/strict';
import { securityGuard } from './security-guard.js';

test('securityGuard blocks path traversal and script probes', () => {
  let statusCode = 0;
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    json() {
      return this;
    },
  };

  let passed = false;
  securityGuard({ originalUrl: '/api/products' }, res, () => {
    passed = true;
  });
  assert.equal(passed, true);

  securityGuard({ originalUrl: '/api/products?q=../../etc/passwd' }, res, () => {});
  assert.equal(statusCode, 400);
});
