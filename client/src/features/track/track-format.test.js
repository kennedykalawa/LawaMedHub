import test from 'node:test';
import assert from 'node:assert/strict';
import { formatEventTime, formatOrderStatusLabel } from './track-format.js';

test('formatOrderStatusLabel formats snake_case statuses', () => {
  assert.equal(formatOrderStatusLabel('in_transit'), 'In Transit');
  assert.equal(formatOrderStatusLabel('received'), 'Received');
});

test('formatEventTime handles empty or invalid dates safely', () => {
  assert.equal(formatEventTime(''), '');
  assert.equal(formatEventTime('invalid-date'), '');
  assert.ok(formatEventTime('2026-12-28T10:00:00Z').length > 0);
});
