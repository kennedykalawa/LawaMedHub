import test from 'node:test';
import assert from 'node:assert/strict';
import { formatKsh } from './storage.js';

test('formatKsh formats client prices cleanly', () => {
  assert.equal(formatKsh(2450), 'KSh 2,450.00');
});
