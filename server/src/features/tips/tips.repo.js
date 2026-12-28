import { pool } from '../../shared/config/db.js';

export async function listPublishedTips() {
  const { rows } = await pool.query(
    `SELECT * FROM health_tips WHERE is_published = TRUE ORDER BY created_at DESC`
  );
  return rows;
}

export async function listAllTips() {
  const { rows } = await pool.query(`SELECT * FROM health_tips ORDER BY created_at DESC`);
  return rows;
}

export async function insertTip({ title, category, summary, content, isPublished }) {
  const { rows } = await pool.query(
    `INSERT INTO health_tips (title, category, summary, content, is_published)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [title, category, summary, content, isPublished]
  );
  return rows[0];
}

export async function deleteTipById(id) {
  const { rowCount } = await pool.query(`DELETE FROM health_tips WHERE id = $1`, [id]);
  return rowCount > 0;
}
