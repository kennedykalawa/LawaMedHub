import test from 'node:test';
import assert from 'node:assert/strict';
import { validateProductPayload } from './products.validation.js';
import { getProductDetails } from './products.service.js';

test('validateProductPayload enforces positive price and valid discount', () => {
  assert.throws(() => validateProductPayload({ name: 'Monitor', sku: 'M1', price: -5 }), /positive price/);
  assert.throws(
    () => validateProductPayload({ name: 'Monitor', sku: 'M1', price: 100, discountPrice: 120 }),
    /lower than base price/
  );

  const valid = validateProductPayload({
    name: 'Pulse Oximeter',
    sku: 'pox-01',
    price: 4500,
    handlingType: 'COLD_CHAIN',
    bulkTiers: [{ minQty: 10, unitPrice: 4000 }],
  });
  assert.equal(valid.sku, 'POX-01');
  assert.equal(valid.bulkTiers.length, 1);
});

test('getProductDetails throws 404 when slug is missing', async () => {
  await assert.rejects(
    () => getProductDetails('unknown', { findProductBySlug: async () => null }),
    /Product not found/
  );
});
