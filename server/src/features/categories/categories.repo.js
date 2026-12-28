import { pool } from '../../shared/config/db.js';

export async function listCategories() {
  const { rows } = await pool.query(
    `SELECT id, name, slug, description
     FROM categories
     ORDER BY name ASC`
  );
  return rows;
}

export async function findCategoryBySlug(slug) {
  const { rows } = await pool.query(
    `SELECT id, name, slug, description
     FROM categories
     WHERE slug = $1`,
    [slug]
  );
  return rows[0] || null;
}

export async function createCategory({ name, slug, description = null }) {
  const { rows } = await pool.query(
    `INSERT INTO categories (name, slug, description)
     VALUES ($1, $2, $3)
     RETURNING id, name, slug, description`,
    [name, slug, description]
  );
  return rows[0];
}

export async function deleteCategoryById(id) {
  const { rowCount } = await pool.query(
    `DELETE FROM categories WHERE id = $1`,
    [id]
  );
  return rowCount > 0;
}
