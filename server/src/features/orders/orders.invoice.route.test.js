import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../app.js';

test('POST /api/orders/admin/:id/invoice requires authentication', async () => {
  const app = createApp();
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/orders/admin/1/invoice`, {
      method: 'POST',
    });
    assert.equal(res.status, 401);
  } finally {
    server.close();
  }
});
