import test from 'node:test';
import assert from 'node:assert/strict';
import { removeDiscount, toggleDiscount } from './discounts.service.js';

test('toggleDiscount and removeDiscount throw 404 when missing', async () => {
  await assert.rejects(
    () => toggleDiscount(99, false, { setDiscountActive: async () => null }),
    /Discount not found/
  );
  await assert.rejects(
    () => removeDiscount(99, { deleteDiscountById: async () => false }),
    /Discount not found/
  );
});
