import test from 'node:test';
import assert from 'node:assert/strict';
import { confirmGoodsReceived } from './orders.tracking.service.js';

test('confirmGoodsReceived marks delivered order as received and logs event', async () => {
  const events = [{ status: 'delivered' }];
  const deps = {
    ordersRepo: {
      async findOrderByNumber() {
        return {
          id: 7,
          order_number: 'LMH-1007',
          tracking_token: 'tr_abc',
          customer_phone: '0700112233',
          delivery_address: 'Westlands Clinic',
          status: 'delivered',
        };
      },
    },
    trackingRepo: {
      async markOrderReceived(id) {
        return { id, order_number: 'LMH-1007', status: 'received' };
      },
      async insertTrackingEvent(ev) {
        events.push(ev);
        return ev;
      },
      async listTrackingEvents() {
        return events;
      },
    },
  };

  const res = await confirmGoodsReceived({ orderNumber: 'LMH-1007', token: 'tr_abc' }, deps);
  assert.equal(res.order.status, 'received');
  assert.equal(res.events.length, 2);
});
