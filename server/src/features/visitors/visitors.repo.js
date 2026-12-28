import { pool } from '../../shared/config/db.js';

export async function insertVisitorEvent({ sessionId, ipAddress, userAgent, page, action, details }) {
  const { rows } = await pool.query(
    `INSERT INTO visitor_events (session_id, ip_address, user_agent, page, action, details_json)
     VALUES ($1, $2, $3, $4, $5, $6::jsonb)
     RETURNING id, page, action, created_at`,
    [sessionId, ipAddress, userAgent, page, action, details ? JSON.stringify(details) : null]
  );
  return rows[0];
}

export async function listRecentVisitorEvents(limit = 100) {
  const { rows } = await pool.query(
    `SELECT id, session_id, page, action, created_at
     FROM visitor_events
     ORDER BY created_at DESC
     LIMIT $1`,
    [Math.min(500, Math.max(1, Number(limit || 100)))]
  );
  return rows;
}
