import test from 'node:test';
import assert from 'node:assert/strict';
import { filterAdminOrders } from './admin-filters.js';

test('filterAdminOrders matches LMH code, customer name, or phone', () => {
  const orders = [
    { order_number: 'LMH-1001', customer_name: 'Nairobi Clinic', customer_phone: '0711000222' },
    { order_number: 'LMH-1002', customer_name: 'Mombasa Lab', customer_phone: '0799888777' },
  ];
  assert.equal(filterAdminOrders(orders, '1002').length, 1);
  assert.equal(filterAdminOrders(orders, 'nairobi').length, 1);
  assert.equal(filterAdminOrders(orders, '').length, 2);
});
