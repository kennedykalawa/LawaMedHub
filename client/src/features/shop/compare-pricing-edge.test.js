import test from 'node:test';
import assert from 'node:assert/strict';
import { getComparedBestPriceId } from './compare-pricing.js';

test('getComparedBestPriceId returns null for empty list', () => {
  assert.equal(getComparedBestPriceId([]), null);
});
