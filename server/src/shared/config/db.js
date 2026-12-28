import pg from 'pg';
import { env } from './env.js';

const { Pool } = pg;

export const pool = new Pool({
  connectionString: env.databaseUrl,
  // Render managed PostgreSQL requires SSL in production.
  ssl: env.nodeEnv === 'production' ? { rejectUnauthorized: false } : false,
});

/**
 * Verifies database connectivity for /api/health and startup checks.
 */
export async function pingDatabase() {
  await pool.query('SELECT 1');
}
