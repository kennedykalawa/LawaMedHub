import { pool } from '../../shared/config/db.js';

export async function markInvoiceGenerated(orderId) {
  const { rows } = await pool.query(
    `UPDATE orders
     SET invoice_generated_at = NOW(),
         status = CASE WHEN status IN ('pending', 'confirmed') THEN 'invoiced' ELSE status END,
         updated_at = NOW()
     WHERE id = $1
     RETURNING *`,
    [orderId]
  );
  return rows[0] || null;
}
