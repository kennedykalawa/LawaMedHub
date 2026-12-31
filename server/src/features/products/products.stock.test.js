import test from 'node:test';
import assert from 'node:assert/strict';
import { hasSufficientStock, isLowStock } from './products.stock.js';

test('isLowStock flags quantities at or below 5', () => {
  assert.equal(isLowStock(0), true);
  assert.equal(isLowStock(5), true);
  assert.equal(isLowStock(6), false);
});

test('hasSufficientStock checks requested quantity against stock', () => {
  assert.equal(hasSufficientStock(4, 4), true);
  assert.equal(hasSufficientStock(3, 5), false);
});
