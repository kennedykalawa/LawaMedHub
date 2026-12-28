import test from 'node:test';
import assert from 'node:assert/strict';
import { validateOrderPayload, validateStatusUpdatePayload } from './orders.validation.js';

test('validateOrderPayload requires customer name, phone, address, and items', () => {
  assert.throws(() => validateOrderPayload({ customerName: 'Ada' }), /required/);
  assert.throws(
    () => validateOrderPayload({ customerName: 'Ada', customerPhone: '0712345678', deliveryAddress: 'Nairobi', items: [] }),
    /at least one item/
  );

  const valid = validateOrderPayload({
    customerName: 'Dr. Ada',
    customerPhone: '0712345678',
    deliveryMethod: 'COLD_CHAIN',
    deliveryAddress: 'Upper Hill Clinic',
    discountCode: 'med10',
    items: [{ productId: 1, quantity: 3 }],
  });
  assert.equal(valid.discountCode, 'MED10');
  assert.equal(valid.deliveryMethod, 'COLD_CHAIN');
});

test('validateStatusUpdatePayload rejects unknown statuses', () => {
  assert.throws(() => validateStatusUpdatePayload({ status: 'flying' }), /Invalid order status/);
  assert.equal(validateStatusUpdatePayload({ status: 'received' }).status, 'received');
});
