import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateLineTotal, resolveEffectiveUnitPrice } from './products.pricing.js';

test('resolveEffectiveUnitPrice applies lowest valid price between discount and bulk tier', () => {
  const unit = resolveEffectiveUnitPrice({
    price: 1000,
    discountPrice: 900,
    bulkTiers: [
      { min_qty: 10, unit_price: 820 },
      { min_qty: 50, unit_price: 750 },
    ],
    quantity: 15,
  });
  assert.equal(unit, 820);
});

test('calculateLineTotal multiplies resolved unit price by quantity', () => {
  const result = calculateLineTotal({
    price: 500,
    bulkTiers: [{ min_qty: 5, unit_price: 450 }],
    quantity: 6,
  });
  assert.equal(result.unitPrice, 450);
  assert.equal(result.lineTotal, 2700);
});
