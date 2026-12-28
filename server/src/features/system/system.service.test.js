import test from 'node:test';
import assert from 'node:assert/strict';
import { getSystemHealth } from './system.service.js';

test('getSystemHealth returns service metadata and uptime', async () => {
  const health = await getSystemHealth();
  assert.equal(health.status, 'ok');
  assert.equal(health.service, 'lawamedhub-server');
  assert.equal(typeof health.uptimeSeconds, 'number');
});
