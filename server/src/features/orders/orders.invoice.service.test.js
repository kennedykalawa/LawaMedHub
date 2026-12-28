import test from 'node:test';
import assert from 'node:assert/strict';
import { generateInvoicePayloadForAdmin } from './orders.invoice.service.js';

test('generateInvoicePayloadForAdmin marks invoice generated and logs tracking event', async () => {
  const events = [];
  const res = await generateInvoicePayloadForAdmin(
    4,
    { logoDataUrl: 'data:image/png;base64,XYZ' },
    {
      adminRepo: {
        async findOrderById(id) {
          return {
            id,
            order_number: 'LMH-1004',
            customer_name: 'Grace',
            delivery_method: 'COURIER',
            delivery_address: 'Nakuru',
            delivery_fee: 350,
            discount_amount: 0,
          };
        },
      },
      ordersRepo: {
        async findOrderItems() {
          return [{ product_name: 'Pulse Oximeter', quantity: 1, unit_price: 4500 }];
        },
      },
      invoiceRepo: {
        async markInvoiceGenerated(id) {
          return { id, status: 'invoiced', order_number: 'LMH-1004' };
        },
      },
      trackingRepo: {
        async insertTrackingEvent(ev) {
          events.push(ev);
          return ev;
        },
      },
    }
  );

  assert.equal(res.order.status, 'invoiced');
  assert.equal(res.payload.docNumber, 'LMH-1004');
  assert.equal(events.length, 1);
});
