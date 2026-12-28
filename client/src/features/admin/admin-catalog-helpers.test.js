import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeProductFormPayload } from './admin-catalog-helpers.js';

test('normalizeProductFormPayload normalizes SKU and filters valid bulk tiers', () => {
  const res = normalizeProductFormPayload(
    { sku: 'ecg-1', name: 'ECG', price: '12000', discountPrice: '', stockQty: '5' },
    [{ minQty: '10', unitPrice: '10500' }, { minQty: '1', unitPrice: '11000' }],
    'img_1',
    null
  );
  assert.equal(res.sku, 'ECG-1');
  assert.equal(res.bulkTiers.length, 1);
  assert.equal(res.discountPrice, null);
});
