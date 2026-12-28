import { pool } from '../../shared/config/db.js';

export async function listOrdersByTab(tab = 'active') {
  let where = `deleted_at IS NULL AND status NOT IN ('delivered', 'received', 'cancelled')`;
  if (tab === 'archive') {
    where = `deleted_at IS NULL AND status IN ('delivered', 'received', 'cancelled')`;
  } else if (tab === 'trash') {
    where = `deleted_at IS NOT NULL`;
  }

  const { rows } = await pool.query(
    `SELECT * FROM orders WHERE ${where} ORDER BY created_at DESC`
  );
  return rows;
}

export async function findOrderById(id) {
  const { rows } = await pool.query(`SELECT * FROM orders WHERE id = $1`, [id]);
  return rows[0] || null;
}

export async function softDeleteOrder(id) {
  const { rows } = await pool.query(
    `UPDATE orders SET deleted_at = NOW(), updated_at = NOW() WHERE id = $1 RETURNING *`,
    [id]
  );
  return rows[0] || null;
}

export async function restoreOrder(id) {
  const { rows } = await pool.query(
    `UPDATE orders SET deleted_at = NULL, updated_at = NOW() WHERE id = $1 RETURNING *`,
    [id]
  );
  return rows[0] || null;
}

export async function purgeOrder(id) {
  const { rowCount } = await pool.query(`DELETE FROM orders WHERE id = $1`, [id]);
  return rowCount > 0;
}
