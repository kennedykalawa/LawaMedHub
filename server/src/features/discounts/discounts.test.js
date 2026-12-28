import test from 'node:test';
import assert from 'node:assert/strict';
import { computeDiscountAmount, validatePromoCode } from './discounts.service.js';
import { validateDiscountPayload } from './discounts.validation.js';

test('validateDiscountPayload rejects percentage over 100', () => {
  assert.throws(
    () => validateDiscountPayload({ code: 'MED200', discountType: 'PERCENT', value: 120 }),
    /cannot exceed 100%/
  );
  const valid = validateDiscountPayload({ code: 'clinic10', discountType: 'PERCENT', value: 10 });
  assert.equal(valid.code, 'CLINIC10');
});

test('computeDiscountAmount handles PERCENT and FIXED caps', () => {
  assert.equal(computeDiscountAmount({ discount_type: 'PERCENT', value: 15 }, 2000), 300);
  assert.equal(computeDiscountAmount({ discount_type: 'FIXED', value: 5000 }, 1200), 1200);
});

test('validatePromoCode checks active status and min order amount', async () => {
  const fakeRepo = {
    async findDiscountByCode() {
      return { code: 'MED10', discount_type: 'PERCENT', value: 10, min_order_amount: 1000, is_active: true };
    },
  };
  await assert.rejects(() => validatePromoCode({ code: 'MED10', subtotal: 500 }, fakeRepo), /Minimum order/);
  const ok = await validatePromoCode({ code: 'MED10', subtotal: 2000 }, fakeRepo);
  assert.equal(ok.discountAmount, 200);
});
