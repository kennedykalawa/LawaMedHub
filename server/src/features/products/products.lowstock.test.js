import test from 'node:test';
import assert from 'node:assert/strict';
import { getLowStockAlerts } from './products.service.js';

test('getLowStockAlerts forwards threshold to repository', async () => {
  let receivedThreshold = 0;
  const rows = await getLowStockAlerts(5, {
    async listLowStockProducts(threshold) {
      receivedThreshold = threshold;
      return [{ id: 1, sku: 'POX-1', stock_qty: 2 }];
    },
  });
  assert.equal(receivedThreshold, 5);
  assert.equal(rows.length, 1);
});
