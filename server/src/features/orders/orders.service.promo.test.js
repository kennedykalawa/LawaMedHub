import test from 'node:test';
import assert from 'node:assert/strict';
import { placeOrder } from './orders.service.js';

test('placeOrder applies validated promo code discount to totalAmount', async () => {
  const result = await placeOrder(
    {
      customerName: 'Aga Khan Clinic',
      customerPhone: '0722000111',
      deliveryMethod: 'PICKUP',
      deliveryAddress: 'Nairobi Hub Pickup',
      discountCode: 'MED10',
      orderType: 'STANDARD',
      items: [{ productId: 1, quantity: 2 }],
    },
    {
      productsRepo: {
        async findProductById() {
          return { id: 1, name: 'ECG Cable', price: 2000, is_active: true, bulk_tiers: [] };
        },
      },
      discountsService: {
        async validatePromoCode({ code, subtotal }) {
          assert.equal(code, 'MED10');
          assert.equal(subtotal, 4000);
          return { discount: { code: 'MED10' }, discountAmount: 400 };
        },
      },
      ordersRepo: {
        async getNextOrderNumber() {
          return 'LMH-1002';
        },
        async insertOrder(o) {
          return { id: 2, ...o, order_number: o.orderNumber, tracking_token: o.trackingToken };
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
          return ev;
        },
      },
    }
  );

  assert.equal(result.order.discountAmount, 400);
  assert.equal(result.order.totalAmount, 3600);
});
