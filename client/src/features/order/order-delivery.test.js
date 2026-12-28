import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateDeliveryFee } from './order-delivery.js';

test('estimateDeliveryFee matches backend delivery fee rules', () => {
  assert.equal(estimateDeliveryFee('COURIER', 10000), 350);
  assert.equal(estimateDeliveryFee('COURIER', 26000), 0);
  assert.equal(estimateDeliveryFee('COLD_CHAIN', 26000), 900);
  assert.equal(estimateDeliveryFee('FREIGHT', 1000), 2500);
});
