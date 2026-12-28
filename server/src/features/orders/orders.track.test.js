import test from 'node:test';
import assert from 'node:assert/strict';
import { lookupOrderTracking } from './orders.tracking.service.js';

test('lookupOrderTracking allows valid token or matching phone last 4 digits', async () => {
  const deps = {
    ordersRepo: {
      async findOrderByNumber() {
        return { id: 1, order_number: 'LMH-1001', tracking_token: 'tr_secret', customer_phone: '+254712345678' };
      },
      async findOrderItems() {
        return [{ product_name: 'Monitor', quantity: 1 }];
      },
    },
    trackingRepo: {
      async listTrackingEvents() {
        return [{ status: 'pending' }];
      },
    },
  };

  await assert.rejects(
    () => lookupOrderTracking({ orderNumber: 'LMH-1001', phoneLast4: '0000' }, deps),
    /Provide a valid tracking token/
  );

  const byPhone = await lookupOrderTracking({ orderNumber: 'LMH-1001', phoneLast4: '5678' }, deps);
  assert.equal(byPhone.order.order_number, 'LMH-1001');

  const byToken = await lookupOrderTracking({ orderNumber: 'LMH-1001', token: 'tr_secret' }, deps);
  assert.equal(byToken.items.length, 1);
});
