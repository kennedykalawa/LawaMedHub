import test from 'node:test';
import assert from 'node:assert/strict';
import { confirmGoodsReceived } from './orders.tracking.service.js';

test('confirmGoodsReceived rejects pending orders before dispatch', async () => {
  const deps = {
    ordersRepo: {
      async findOrderByNumber() {
        return { id: 1, order_number: 'LMH-1001', tracking_token: 'tr_x', status: 'pending' };
      },
    },
    trackingRepo: {},
  };

  await assert.rejects(
    () => confirmGoodsReceived({ orderNumber: 'LMH-1001', token: 'tr_x' }, deps),
    /once dispatched or delivered/
  );
});
