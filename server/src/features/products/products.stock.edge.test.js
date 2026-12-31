import test from 'node:test';
import assert from 'node:assert/strict';
import { hasSufficientStock, isLowStock, LOW_STOCK_LIMIT } from './products.stock.js';

test('products.stock handles nullish values and default limit', () => {
  assert.equal(LOW_STOCK_LIMIT, 5);
  assert.equal(isLowStock(null), true);
  assert.equal(hasSufficientStock(null, 1), false);
});
