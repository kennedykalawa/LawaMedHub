import test from 'node:test';
import assert from 'node:assert/strict';
import { updateOrderStatusAsAdmin } from './orders.admin.service.js';

test('updateOrderStatusAsAdmin updates status and appends tracking event', async () => {
  const events = [];
  const res = await updateOrderStatusAsAdmin(
    12,
    { status: 'in_transit', location: 'Mombasa Road Hub', note: 'Courier departed' },
    {
      adminRepo: {
        async findOrderById(id) {
          return { id, status: 'packed' };
        },
      },
      trackingRepo: {
        async updateOrderStatus(id, status) {
          return { id, status };
        },
        async insertTrackingEvent(ev) {
          events.push(ev);
          return ev;
        },
        async listTrackingEvents() {
          return events;
        },
      },
    }
  );

  assert.equal(res.order.status, 'in_transit');
  assert.equal(res.events.length, 1);
  assert.equal(res.events[0].location, 'Mombasa Road Hub');
});
