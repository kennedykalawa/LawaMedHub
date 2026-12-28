import bcrypt from 'bcryptjs';
import { pool } from '../../shared/config/db.js';

/**
 * Seeds the initial super_admin user if not already present.
 * Usage: ADMIN_USERNAME=admin ADMIN_PASSWORD=strongpass npm run seed:admin
 */
async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'LawaAdmin123!';
  const hash = await bcrypt.hash(password, 10);

  await pool.query(
    `INSERT INTO admins (username, password_hash, role, permissions)
     VALUES ($1, $2, 'super_admin', '["*"]'::jsonb)
     ON CONFLICT (username) DO NOTHING`,
    [username, hash]
  );

  console.log(`Seeded admin account: ${username}`);
  await pool.end();
}

seedAdmin().catch((err) => {
  console.error('Failed to seed admin:', err);
  process.exit(1);
});
