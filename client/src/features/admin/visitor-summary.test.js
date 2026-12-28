import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeVisitorPages } from './visitor-summary.js';

test('summarizeVisitorPages groups and sorts page counts descending', () => {
  const summary = summarizeVisitorPages([
    { page: 'shop' },
    { page: 'home' },
    { page: 'shop' },
  ]);
  assert.equal(summary[0].page, 'shop');
  assert.equal(summary[0].total, 2);
});
