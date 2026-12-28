import { pool } from '../../shared/config/db.js';

export async function insertTrackingEvent({ orderId, status, location = null, note = null }) {
  const { rows } = await pool.query(
    `INSERT INTO order_tracking_events (order_id, status, location, note)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [orderId, status, location, note]
  );
  return rows[0];
}

export async function listTrackingEvents(orderId) {
  const { rows } = await pool.query(
    `SELECT id, status, location, note, created_at
     FROM order_tracking_events
     WHERE order_id = $1
     ORDER BY created_at ASC, id ASC`,
    [orderId]
  );
  return rows;
}

export async function updateOrderStatus(orderId, status) {
  const { rows } = await pool.query(
    `UPDATE orders SET status = $2, updated_at = NOW() WHERE id = $1 RETURNING *`,
    [orderId, status]
  );
  return rows[0] || null;
}

export async function markOrderReceived(orderId) {
  const { rows } = await pool.query(
    `UPDATE orders
     SET status = 'received', received_at = NOW(), updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [orderId]
  );
  return rows[0] || null;
}
