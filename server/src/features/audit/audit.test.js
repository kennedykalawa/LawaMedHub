import test from 'node:test';
import assert from 'node:assert/strict';
import { recordAudit } from './audit.service.js';

test('recordAudit forwards structured admin action to repository', async () => {
  const entries = [];
  const fakeRepo = {
    async insertAuditLog(entry) {
      entries.push(entry);
      return { id: 1, ...entry };
    },
  };

  const saved = await recordAudit(
    { actorId: 1, actorUsername: 'admin', action: 'PRODUCT_CREATED', target: 'POX-01' },
    fakeRepo
  );
  assert.equal(saved.action, 'PRODUCT_CREATED');
  assert.equal(entries.length, 1);
});
