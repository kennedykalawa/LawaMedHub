import test from 'node:test';
import assert from 'node:assert/strict';
import { getStockStatus } from './stock-alerts.js';

test('getStockStatus handles null, negative, and boundary quantities', () => {
  assert.equal(getStockStatus(null).level, 'out');
  assert.equal(getStockStatus(-2).level, 'out');
  assert.equal(getStockStatus(5).level, 'low');
});
