import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app.js';

test('protected admin routes reject unauthenticated requests with 401', async () => {
  const app = createApp();
  const server = app.listen(0);
  const { port } = server.address();

  try {
    for (const path of [
      '/api/products/admin/low-stock',
      '/api/auth/me',
      '/api/discounts',
      '/api/audit',
      '/api/reviews/admin',
      '/api/orders/admin',
      '/api/quotes/admin',
      '/api/support/admin',
      '/api/visitors',
    ]) {
      const res = await fetch(`http://127.0.0.1:${port}${path}`);
      assert.equal(res.status, 401, `Expected 401 for ${path}`);
    }
  } finally {
    server.close();
  }
});
