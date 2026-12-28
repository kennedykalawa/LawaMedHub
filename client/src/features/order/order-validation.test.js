import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCheckoutForm } from './order-validation.js';

test('validateCheckoutForm validates name, phone, and address', () => {
  assert.match(validateCheckoutForm({ customerName: '', customerPhone: '0712345678', deliveryAddress: 'CBD' }), /Full name/);
  assert.match(validateCheckoutForm({ customerName: 'Ada', customerPhone: '123', deliveryAddress: 'CBD' }), /phone/);
  assert.equal(validateCheckoutForm({ customerName: 'Ada', customerPhone: '0712345678', deliveryAddress: 'CBD' }), '');
});
