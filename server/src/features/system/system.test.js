import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../../app.js';

test('createApp responds on /api/health with security headers', async () => {
  const app = createApp();
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(res.headers.get('cache-control'), 'no-store');
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'lawamedhub-server');
  } finally {
    server.close();
  }
});
