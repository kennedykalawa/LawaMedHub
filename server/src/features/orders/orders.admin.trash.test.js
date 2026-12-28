import test from 'node:test';
import assert from 'node:assert/strict';
import {
  deleteOrderForever,
  moveOrderToTrash,
  restoreTrashedOrder,
} from './orders.admin.service.js';

test('trash, restore, and purge throw 404 when order does not exist', async () => {
  const missingRepo = {
    softDeleteOrder: async () => null,
    restoreOrder: async () => null,
    purgeOrder: async () => false,
  };

  await assert.rejects(() => moveOrderToTrash(99, missingRepo), /Order not found/);
  await assert.rejects(() => restoreTrashedOrder(99, missingRepo), /Order not found/);
  await assert.rejects(() => deleteOrderForever(99, missingRepo), /Order not found/);
});

test('trash and restore return updated order record', async () => {
  const repo = {
    softDeleteOrder: async (id) => ({ id, deleted_at: '2026-12-28T10:00:00Z' }),
    restoreOrder: async (id) => ({ id, deleted_at: null }),
    purgeOrder: async () => true,
  };

  const trashed = await moveOrderToTrash(5, repo);
  assert.ok(trashed.deleted_at);
  const restored = await restoreTrashedOrder(5, repo);
  assert.equal(restored.deleted_at, null);
  const purged = await deleteOrderForever(5, repo);
  assert.equal(purged.deleted, true);
});
