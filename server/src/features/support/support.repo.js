import { pool } from '../../shared/config/db.js';

export async function insertTicket({ orderNumber, name, email, phone, subject, message }) {
  const { rows } = await pool.query(
    `INSERT INTO support_tickets (order_number, name, email, phone, subject, message)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [orderNumber, name, email, phone, subject, message]
  );
  return rows[0];
}

export async function listTickets() {
  const { rows } = await pool.query(`SELECT * FROM support_tickets ORDER BY created_at DESC`);
  return rows;
}

export async function updateTicketStatus(id, status) {
  const { rows } = await pool.query(
    `UPDATE support_tickets SET status = $2 WHERE id = $1 RETURNING *`,
    [id, status]
  );
  return rows[0] || null;
}
