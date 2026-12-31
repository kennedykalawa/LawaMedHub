import test from 'node:test';
import assert from 'node:assert/strict';
import { filterLowStockProducts, sortByStockAsc } from './stock-alerts-filter.js';

test('filterLowStockProducts and sortByStockAsc prioritize lowest stock items', () => {
  const items = [
    { id: 1, stock_qty: 20 },
    { id: 2, stock_qty: 4 },
    { id: 3, stock_qty: 0 },
  ];
  const low = sortByStockAsc(filterLowStockProducts(items));
  assert.deepEqual(low.map((i) => i.id), [3, 2]);
});
