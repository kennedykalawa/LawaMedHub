import test from 'node:test';
import assert from 'node:assert/strict';
import { collectSpecKeys, toggleCompareProduct } from './compare-helpers.js';

test('toggleCompareProduct toggles items and caps list at max 3', () => {
  let list = [];
  list = toggleCompareProduct(list, { id: 1 });
  list = toggleCompareProduct(list, { id: 2 });
  list = toggleCompareProduct(list, { id: 3 });
  list = toggleCompareProduct(list, { id: 4 });
  assert.deepEqual(list.map((i) => i.id), [2, 3, 4]);

  list = toggleCompareProduct(list, { id: 3 });
  assert.deepEqual(list.map((i) => i.id), [2, 4]);
});

test('collectSpecKeys gathers unique spec keys across compared products', () => {
  const keys = collectSpecKeys([
    { specs: { Warranty: '2 yrs', Voltage: '240V' } },
    { specs: { Voltage: '220V', Weight: '4kg' } },
  ]);
  assert.deepEqual(keys, ['Warranty', 'Voltage', 'Weight']);
});
