import test from 'node:test';
import assert from 'node:assert/strict';
import { toOrderSummary } from './orders.mapper.js';

test('toOrderSummary strips internal tracking_token from public summary', () => {
  const summary = toOrderSummary({
    id: 1,
    order_number: 'LMH-1001',
    tracking_token: 'tr_secret',
    status: 'pending',
    customer_name: 'Clinic A',
    total_amount: 5000,
  });
  assert.equal(summary.order_number, 'LMH-1001');
  assert.equal(summary.tracking_token, undefined);
});
