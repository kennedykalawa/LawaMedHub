import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDeliveryFee } from './orders.delivery.js';

test('calculateDeliveryFee waives courier fee on orders >= 25000', () => {
  assert.equal(calculateDeliveryFee('COURIER', 5000), 350);
  assert.equal(calculateDeliveryFee('COURIER', 25000), 0);
  assert.equal(calculateDeliveryFee('COLD_CHAIN', 30000), 900);
  assert.equal(calculateDeliveryFee('FREIGHT', 10000), 2500);
  assert.equal(calculateDeliveryFee('PICKUP', 1000), 0);
});
