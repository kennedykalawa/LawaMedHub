import test from 'node:test';
import assert from 'node:assert/strict';
import { computeCartTotals, getCartItemUnitPrice } from './cart-pricing.js';

test('getCartItemUnitPrice resolves bulk tier and discount_price', () => {
  const item = {
    price: 1000,
    discount_price: 900,
    bulk_tiers: [{ min_qty: 10, unit_price: 800 }],
    quantity: 12,
  };
  assert.equal(getCartItemUnitPrice(item), 800);
});

test('computeCartTotals subtracts promo discount safely', () => {
  const totals = computeCartTotals([{ price: 500, quantity: 3 }], 200);
  assert.equal(totals.subtotal, 1500);
  assert.equal(totals.total, 1300);
});
