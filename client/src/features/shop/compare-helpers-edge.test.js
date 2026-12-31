import test from 'node:test';
import assert from 'node:assert/strict';
import { collectSpecKeys, toggleCompareProduct } from './compare-helpers.js';

test('toggleCompareProduct ignores invalid products and collectSpecKeys handles empty specs', () => {
  const initial = [{ id: 1 }];
  assert.deepEqual(toggleCompareProduct(initial, null), initial);
  assert.deepEqual(collectSpecKeys([{ specs: null }, {}]), []);
});
