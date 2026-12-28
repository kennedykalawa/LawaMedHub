import test from 'node:test';
import assert from 'node:assert/strict';
import { addCategory, removeCategory } from './categories.service.js';

test('addCategory validates name and generates slug', async () => {
  await assert.rejects(() => addCategory({ name: '' }, {}), /Category name is required/);

  const fakeRepo = {
    findCategoryBySlug: async () => null,
    createCategory: async (data) => ({ id: 1, ...data }),
  };
  const created = await addCategory({ name: 'ICU & Monitoring' }, fakeRepo);
  assert.equal(created.slug, 'icu-monitoring');
});

test('removeCategory throws 404 when missing', async () => {
  await assert.rejects(
    () => removeCategory(99, { deleteCategoryById: async () => false }),
    /Category not found/
  );
});
