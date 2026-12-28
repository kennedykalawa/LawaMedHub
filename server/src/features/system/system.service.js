import { pingDatabase } from '../../shared/config/db.js';
import { env } from '../../shared/config/env.js';

/**
 * Returns live runtime diagnostics for the health endpoint and admin system monitor.
 */
export async function getSystemHealth() {
  let db = 'disconnected';
  try {
    await pingDatabase();
    db = 'connected';
  } catch {
    db = 'disconnected';
  }

  return {
    status: 'ok',
    service: 'lawamedhub-server',
    environment: env.nodeEnv,
    db,
    uptimeSeconds: Math.floor(process.uptime()),
  };
}
