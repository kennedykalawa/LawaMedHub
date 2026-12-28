import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeCatalogStats } from './admin-stats.js';

test('summarizeCatalogStats counts featured and offer products', () => {
  const stats = summarizeCatalogStats(
    [
      { price: 1000, discount_price: 800, is_featured: true },
      { price: 500, discount_price: null, is_featured: false },
    ],
    [{ id: 1 }, { id: 2 }]
  );
  assert.equal(stats.totalProducts, 2);
  assert.equal(stats.featuredProducts, 1);
  assert.equal(stats.offerProducts, 1);
  assert.equal(stats.totalCategories, 2);
});
