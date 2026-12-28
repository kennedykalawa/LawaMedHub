import { pool } from '../../shared/config/db.js';

export async function insertStoredImage({ id, mimeType, data }) {
  await pool.query(
    `INSERT INTO stored_images (id, mime_type, data)
     VALUES ($1, $2, $3)`,
    [id, mimeType, data]
  );
  return { id, mimeType };
}

export async function findStoredImageById(id) {
  const { rows } = await pool.query(
    `SELECT id, mime_type, data
     FROM stored_images
     WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function deleteStoredImageById(id) {
  const { rowCount } = await pool.query(
    `DELETE FROM stored_images WHERE id = $1`,
    [id]
  );
  return rowCount > 0;
}
