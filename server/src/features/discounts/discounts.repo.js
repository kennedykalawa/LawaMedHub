import { pool } from '../../shared/config/db.js';

export async function findDiscountByCode(code) {
  const { rows } = await pool.query(
    `SELECT * FROM discounts WHERE UPPER(code) = UPPER($1)`,
    [code]
  );
  return rows[0] || null;
}

export async function listDiscounts() {
  const { rows } = await pool.query(
    `SELECT * FROM discounts ORDER BY created_at DESC`
  );
  return rows;
}

export async function createDiscount({ code, discountType, value, minOrderAmount, expiresAt, isActive }) {
  const { rows } = await pool.query(
    `INSERT INTO discounts (code, discount_type, value, min_order_amount, expires_at, is_active)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [code, discountType, value, minOrderAmount, expiresAt, isActive]
  );
  return rows[0];
}

export async function setDiscountActive(id, isActive) {
  const { rows } = await pool.query(
    `UPDATE discounts SET is_active = $2 WHERE id = $1 RETURNING *`,
    [id, isActive]
  );
  return rows[0] || null;
}

export async function deleteDiscountById(id) {
  const { rowCount } = await pool.query(`DELETE FROM discounts WHERE id = $1`, [id]);
  return rowCount > 0;
}
