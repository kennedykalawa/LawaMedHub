import test from 'node:test';
import assert from 'node:assert/strict';
import { countLowStockProducts, getStockStatus } from './stock-alerts.js';

test('getStockStatus classifies out, low, and ok stock levels', () => {
  assert.equal(getStockStatus(0).level, 'out');
  assert.equal(getStockStatus(3).level, 'low');
  assert.equal(getStockStatus(12).level, 'ok');
});

test('countLowStockProducts counts items at or below threshold', () => {
  assert.equal(
    countLowStockProducts([{ stock_qty: 0 }, { stock_qty: 5 }, { stock_qty: 12 }]),
    2
  );
});
