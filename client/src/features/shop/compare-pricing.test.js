import test from 'node:test';
import assert from 'node:assert/strict';
import { getComparedBestPriceId, getEffectiveComparePrice } from './compare-pricing.js';

test('getEffectiveComparePrice and getComparedBestPriceId pick lowest effective price', () => {
  const items = [
    { id: 1, price: 5000, discount_price: 4200 },
    { id: 2, price: 3900, discount_price: null },
  ];
  assert.equal(getEffectiveComparePrice(items[0]), 4200);
  assert.equal(getComparedBestPriceId(items), 2);
});
