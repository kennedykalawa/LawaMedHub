import test from 'node:test';
import assert from 'node:assert/strict';
import { buildProductQuery, countActiveFilters } from './shop-filters.js';

test('buildProductQuery omits empty parameters', () => {
  const qs = buildProductQuery({ category: 'diagnostic-equipment', search: '', sort: 'price_asc' });
  assert.equal(qs, 'category=diagnostic-equipment&sort=price_asc');
});

test('countActiveFilters counts only non-empty filter fields', () => {
  assert.equal(countActiveFilters({ category: 'ppe', search: 'gloves', sort: 'newest' }), 2);
});
