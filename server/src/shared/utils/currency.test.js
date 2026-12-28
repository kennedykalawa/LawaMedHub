import test from 'node:test';
import assert from 'node:assert/strict';
import { formatKsh, roundMoney } from './currency.js';

test('formatKsh formats numbers with KSh prefix and 2 decimals', () => {
  assert.equal(formatKsh(1500), 'KSh 1,500.00');
  assert.equal(formatKsh(0), 'KSh 0.00');
});

test('roundMoney avoids floating point drift', () => {
  assert.equal(roundMoney(10.005), 10.01);
  assert.equal(roundMoney(123.456), 123.46);
});
