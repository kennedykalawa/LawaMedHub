import * as ordersRepo from './orders.repo.js';
import * as trackingRepo from './orders.tracking.repo.js';

function authorizeTrackingAccess(order, { token, phoneLast4 }) {
  if (token && order.tracking_token === token) {
    return true;
  }
  const cleanPhone = String(order.customer_phone || '').replace(/[^\d]/g, '');
  const cleanLast4 = String(phoneLast4 || '').replace(/[^\d]/g, '');
  if (cleanLast4.length === 4 && cleanPhone.endsWith(cleanLast4)) {
    return true;
  }
  return false;
}

export async function lookupOrderTracking({ orderNumber, token, phoneLast4 }, deps = {}) {
  const oRepo = deps.ordersRepo || ordersRepo;
  const tRepo = deps.trackingRepo || trackingRepo;

  const order = await oRepo.findOrderByNumber(orderNumber);
  if (!order) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }

  if (!authorizeTrackingAccess(order, { token, phoneLast4 })) {
    const err = new Error('Provide a valid tracking token or the last 4 digits of your phone number');
    err.status = 403;
    throw err;
  }

  const [items, events] = await Promise.all([
    oRepo.findOrderItems(order.id),
    tRepo.listTrackingEvents(order.id),
  ]);

  return { order, items, events };
}

export async function confirmGoodsReceived({ orderNumber, token, phoneLast4, note }, deps = {}) {
  const oRepo = deps.ordersRepo || ordersRepo;
  const tRepo = deps.trackingRepo || trackingRepo;

  const order = await oRepo.findOrderByNumber(orderNumber);
  if (!order) {
    const err = new Error('Order not found');
    err.status = 404;
    throw err;
  }

  if (!authorizeTrackingAccess(order, { token, phoneLast4 })) {
    const err = new Error('Unauthorized to confirm receipt for this order');
    err.status = 403;
    throw err;
  }

  if (order.status === 'received') {
    const events = await tRepo.listTrackingEvents(order.id);
    return { order, events };
  }

  if (!['in_transit', 'delivered'].includes(order.status)) {
    const err = new Error('Order can only be marked received once dispatched or delivered');
    err.status = 400;
    throw err;
  }

  const updated = await oRepo.findOrderByNumber(orderNumber).then(() => tRepo.markOrderReceived(order.id));
  await tRepo.insertTrackingEvent({
    orderId: order.id,
    status: 'received',
    location: order.delivery_address,
    note: note || 'Confirmed received by customer',
  });

  const events = await tRepo.listTrackingEvents(order.id);
  return { order: updated, events };
}
