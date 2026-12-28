import test from 'node:test';
import assert from 'node:assert/strict';
import { addCategory } from './categories.service.js';

test('addCategory rejects duplicate category slug with 409', async () => {
  await assert.rejects(
    () =>
      addCategory(
        { name: 'Diagnostic Equipment' },
        { findCategoryBySlug: async () => ({ id: 1, slug: 'diagnostic-equipment' }) }
      ),
    /already exists/
  );
});
