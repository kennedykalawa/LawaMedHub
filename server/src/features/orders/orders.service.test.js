import test from 'node:test';
import assert from 'node:assert/strict';
import { placeOrder } from './orders.service.js';

test('placeOrder computes bulk price, generates LMH code, and builds WhatsApp URL', async () => {
  const events = [];
  const result = await placeOrder(
    {
      customerName: 'Nairobi Care Clinic',
      customerPhone: '+254711223344',
      customerEmail: 'procure@clinic.org',
      organizationName: 'Nairobi Care',
      deliveryMethod: 'COURIER',
      deliveryAddress: 'Ngong Road',
      deliveryNotes: 'Call gate',
      discountCode: null,
      orderType: 'STANDARD',
      items: [{ productId: 5, quantity: 10 }],
    },
    {
      productsRepo: {
        async findProductById() {
          return {
            id: 5,
            name: 'Digital Thermometer',
            price: 1000,
            discount_price: null,
            is_active: true,
            bulk_tiers: [{ min_qty: 10, unit_price: 800 }],
          };
        },
      },
      ordersRepo: {
        async getNextOrderNumber() {
          return 'LMH-1001';
        },
        async insertOrder(o) {
          return { id: 99, ...o, order_number: o.orderNumber, tracking_token: o.trackingToken };
        },
        async insertOrderItems(_id, items) {
          return items.map((it) => ({
            product_name: it.productName,
            quantity: it.quantity,
            unit_price: it.unitPrice,
            line_total: it.lineTotal,
          }));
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

  assert.equal(result.order.order_number, 'LMH-1001');
  assert.equal(result.order.totalAmount, 8350);
  assert.equal(events.length, 1);
  assert.match(result.whatsappUrl, /LMH-1001/);
});
