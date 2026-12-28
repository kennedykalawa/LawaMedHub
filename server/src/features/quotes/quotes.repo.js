import { pool } from '../../shared/config/db.js';
import { formatQuoteNumber } from '../../shared/utils/code-generator.js';

export async function getNextQuoteNumber() {
  const { rows } = await pool.query(`SELECT nextval('lmh_quote_seq') AS seq`);
  return formatQuoteNumber(rows[0].seq);
}

export async function insertQuote({ quoteNumber, contactName, organizationName, email, phone, requestedItems, notes }) {
  const { rows } = await pool.query(
    `INSERT INTO bulk_quotes (quote_number, contact_name, organization_name, email, phone, requested_items, notes)
     VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7)
     RETURNING *`,
    [quoteNumber, contactName, organizationName, email, phone, JSON.stringify(requestedItems), notes]
  );
  return rows[0];
}

export async function listQuotes() {
  const { rows } = await pool.query(`SELECT * FROM bulk_quotes ORDER BY created_at DESC`);
  return rows;
}

export async function updateQuoteStatus(id, status) {
  const { rows } = await pool.query(
    `UPDATE bulk_quotes SET status = $2 WHERE id = $1 RETURNING *`,
    [id, status]
  );
  return rows[0] || null;
}
