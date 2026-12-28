import test from 'node:test';
import assert from 'node:assert/strict';
import { removeEquipment, updateEquipment } from './products.service.js';

test('updateEquipment throws 404 when product missing and replaces bulk tiers when found', async () => {
  await assert.rejects(
    () => updateEquipment(99, { name: 'X', sku: 'X1' }, { updateProduct: async () => null }),
    /Product not found/
  );

  let replaced = false;
  const updated = await updateEquipment(
    1,
    { name: 'Autoclave', sku: 'AUT-1', bulkTiers: [{ minQty: 5, unitPrice: 40000 }] },
    {
      updateProduct: async (id, data) => ({ id, ...data }),
      replaceBulkTiers: async () => {
        replaced = true;
      },
      findProductById: async (id) => ({ id, name: 'Autoclave' }),
    }
  );
  assert.equal(replaced, true);
  assert.equal(updated.name, 'Autoclave');
});

test('removeEquipment throws 404 when missing', async () => {
  await assert.rejects(
    () => removeEquipment(404, { deleteProductById: async () => false }),
    /Product not found/
  );
});
