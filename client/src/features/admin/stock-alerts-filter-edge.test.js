import test from 'node:test';
import assert from 'node:assert/strict';
import { sortByStockAsc } from './stock-alerts-filter.js';

test('sortByStockAsc does not mutate input array', () => {
  const input = [{ id: 1, stock_qty: 10 }, { id: 2, stock_qty: 2 }];
  const sorted = sortByStockAsc(input);
  assert.equal(input[0].id, 1);
  assert.equal(sorted[0].id, 2);
});
