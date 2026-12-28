import test from 'node:test';
import assert from 'node:assert/strict';
import { getSavedOrderRefs, saveOrderRef } from './order-history.js';

test('saveOrderRef deduplicates orderNumber and keeps newest first', () => {
  const store = new Map();
  const fakeStorage = {
    getItem: (k) => store.get(k) || null,
    setItem: (k, v) => store.set(k, v),
  };

  saveOrderRef({ orderNumber: 'LMH-1001', trackingToken: 'tr_1' }, fakeStorage);
  saveOrderRef({ orderNumber: 'LMH-1002', trackingToken: 'tr_2' }, fakeStorage);
  saveOrderRef({ orderNumber: 'LMH-1001', trackingToken: 'tr_1b' }, fakeStorage);

  const list = getSavedOrderRefs(fakeStorage);
  assert.equal(list.length, 2);
  assert.equal(list[0].orderNumber, 'LMH-1001');
  assert.equal(list[0].trackingToken, 'tr_1b');
});
