import { pool } from '../../shared/config/db.js';

export async function findAdminByUsername(username) {
  const { rows } = await pool.query(
    `SELECT id, username, password_hash, role, permissions, is_active, created_at
     FROM admins
     WHERE username = $1`,
    [username]
  );
  return rows[0] || null;
}

export async function findAdminById(id) {
  const { rows } = await pool.query(
    `SELECT id, username, role, permissions, is_active, created_at
     FROM admins
     WHERE id = $1`,
    [id]
  );
  return rows[0] || null;
}

export async function listAdmins() {
  const { rows } = await pool.query(
    `SELECT id, username, role, permissions, is_active, created_by, created_at
     FROM admins
     ORDER BY id ASC`
  );
  return rows;
}

export async function createAdmin({ username, passwordHash, role = 'admin', permissions = [], createdBy = null }) {
  const { rows } = await pool.query(
    `INSERT INTO admins (username, password_hash, role, permissions, created_by)
     VALUES ($1, $2, $3, $4::jsonb, $5)
     RETURNING id, username, role, permissions, is_active, created_at`,
    [username, passwordHash, role, JSON.stringify(permissions), createdBy]
  );
  return rows[0];
}

export async function updateAdminActive(id, isActive) {
  const { rows } = await pool.query(
    `UPDATE admins
     SET is_active = $2
     WHERE id = $1
     RETURNING id, username, role, is_active`,
    [id, isActive]
  );
  return rows[0] || null;
}
