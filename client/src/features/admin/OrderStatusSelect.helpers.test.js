import test from 'node:test';
import assert from 'node:assert/strict';
import { canEditOrderStatus, ORDER_STATUS_OPTIONS } from './OrderStatusSelect.helpers.js';

test('canEditOrderStatus disables editing in trash tab', () => {
  assert.equal(canEditOrderStatus('active'), true);
  assert.equal(canEditOrderStatus('trash'), false);
  assert.equal(ORDER_STATUS_OPTIONS.length, 8);
});
