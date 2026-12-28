import { DELIVERY_OPTIONS } from './orders.delivery.js';

const ORDER_TYPES = new Set(['STANDARD', 'BULK', 'WHATSAPP']);
const ALLOWED_STATUSES = new Set([
  'pending',
  'confirmed',
  'invoiced',
  'packed',
  'in_transit',
  'delivered',
  'received',
  'cancelled',
]);

export function validateOrderPayload(body = {}) {
  const customerName = String(body.customerName || '').trim();
  const customerPhone = String(body.customerPhone || '').trim();
  const customerEmail = String(body.customerEmail || '').trim() || null;
  const organizationName = String(body.organizationName || '').trim() || null;
  const deliveryMethod = DELIVERY_OPTIONS[body.deliveryMethod] ? body.deliveryMethod : 'COURIER';
  const deliveryAddress = String(body.deliveryAddress || '').trim();
  const deliveryNotes = String(body.deliveryNotes || '').trim() || null;
  const discountCode = String(body.discountCode || '').trim().toUpperCase() || null;
  const orderType = ORDER_TYPES.has(body.orderType) ? body.orderType : 'STANDARD';
  const items = Array.isArray(body.items) ? body.items : [];

  if (!customerName || customerPhone.length < 7 || !deliveryAddress) {
    const err = new Error('Customer name, valid phone number, and delivery address are required');
    err.status = 400;
    throw err;
  }

  if (items.length === 0) {
    const err = new Error('Order must contain at least one item');
    err.status = 400;
    throw err;
  }

  const normalizedItems = items.map((item) => {
    const productId = Number(item.productId ?? item.id);
    const quantity = Number.parseInt(item.quantity, 10);
    if (!Number.isFinite(productId) || !Number.isFinite(quantity) || quantity < 1) {
      const err = new Error('Each order item requires a valid productId and positive quantity');
      err.status = 400;
      throw err;
    }
    return { productId, quantity };
  });

  return {
    customerName,
    customerPhone,
    customerEmail,
    organizationName,
    deliveryMethod,
    deliveryAddress,
    deliveryNotes,
    discountCode,
    orderType,
    items: normalizedItems,
  };
}

export function validateStatusUpdatePayload(body = {}) {
  const status = String(body.status || '').trim();
  if (!ALLOWED_STATUSES.has(status)) {
    const err = new Error('Invalid order status');
    err.status = 400;
    throw err;
  }
  return {
    status,
    location: String(body.location || '').trim() || null,
    note: String(body.note || '').trim() || null,
  };
}
