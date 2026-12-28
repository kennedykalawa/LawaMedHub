import { pool } from '../../shared/config/db.js';
import { formatOrderNumber } from '../../shared/utils/code-generator.js';

export async function getNextOrderNumber() {
  const { rows } = await pool.query(`SELECT nextval('lmh_order_seq') AS seq`);
  return formatOrderNumber(rows[0].seq);
}

export async function insertOrder(order) {
  const { rows } = await pool.query(
    `INSERT INTO orders (
      order_number, tracking_token, order_type, status,
      customer_name, customer_phone, customer_email, organization_name,
      delivery_method, delivery_address, delivery_notes,
      subtotal, discount_code, discount_amount, delivery_fee, total_amount, whatsapp_sent_at
    ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,NOW())
    RETURNING *`,
    [
      order.orderNumber,
      order.trackingToken,
      order.orderType,
      order.status || 'pending',
      order.customerName,
      order.customerPhone,
      order.customerEmail,
      order.organizationName,
      order.deliveryMethod,
      order.deliveryAddress,
      order.deliveryNotes,
      order.subtotal,
      order.discountCode,
      order.discountAmount,
      order.deliveryFee,
      order.totalAmount,
    ]
  );
  return rows[0];
}

export async function insertOrderItems(orderId, items = []) {
  const inserted = [];
  for (const item of items) {
    const { rows } = await pool.query(
      `INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, line_total)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [orderId, item.productId, item.productName, item.quantity, item.unitPrice, item.lineTotal]
    );
    inserted.push(rows[0]);
  }
  return inserted;
}

export async function findOrderByNumber(orderNumber) {
  const { rows } = await pool.query(
    `SELECT * FROM orders WHERE UPPER(order_number) = UPPER($1) AND deleted_at IS NULL`,
    [orderNumber]
  );
  return rows[0] || null;
}

export async function findOrderItems(orderId) {
  const { rows } = await pool.query(
    `SELECT * FROM order_items WHERE order_id = $1 ORDER BY id ASC`,
    [orderId]
  );
  return rows;
}
