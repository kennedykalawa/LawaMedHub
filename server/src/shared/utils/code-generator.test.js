import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatOrderNumber,
  formatQuoteNumber,
  generateTrackingToken,
} from './code-generator.js';

test('formatOrderNumber formats sequential LMH codes', () => {
  assert.equal(formatOrderNumber(1001), 'LMH-1001');
  assert.equal(formatOrderNumber(42), 'LMH-0042');
});

test('formatQuoteNumber formats sequential LMH-Q codes', () => {
  assert.equal(formatQuoteNumber(1005), 'LMH-Q1005');
});

test('generateTrackingToken creates prefixed random tokens', () => {
  const a = generateTrackingToken();
  const b = generateTrackingToken();
  assert.match(a, /^tr_[a-f0-9]{32}$/);
  assert.notEqual(a, b);
});
