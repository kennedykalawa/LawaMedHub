import { pool } from '../../shared/config/db.js';

export async function insertAuditLog({ actorId = null, actorUsername, action, target = null, details = null, ipAddress = null }) {
  const { rows } = await pool.query(
    `INSERT INTO audit_logs (actor_id, actor_username, action, target, details_json, ip_address)
     VALUES ($1, $2, $3, $4, $5::jsonb, $6)
     RETURNING *`,
    [actorId, actorUsername, action, target, details ? JSON.stringify(details) : null, ipAddress]
  );
  return rows[0];
}

export async function listAuditLogs({ limit = 100 } = {}) {
  const { rows } = await pool.query(
    `SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT $1`,
    [Math.min(500, Math.max(1, Number(limit || 100)))]
  );
  return rows;
}
