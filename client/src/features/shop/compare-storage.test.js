import test from 'node:test';
import assert from 'node:assert/strict';
import { readCompareIds, saveCompareIds } from './compare-storage.js';

test('saveCompareIds and readCompareIds roundtrip product IDs', () => {
  const store = new Map();
  const fake = {
    getItem: (k) => store.get(k) || null,
    setItem: (k, v) => store.set(k, v),
  };
  saveCompareIds([10, 20], fake);
  assert.deepEqual(readCompareIds(fake), [10, 20]);
});
