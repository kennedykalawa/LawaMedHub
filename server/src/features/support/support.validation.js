const TICKET_STATUSES = new Set(['open', 'in_progress', 'resolved']);

export function validateSupportPayload(body = {}) {
  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim() || null;
  const orderNumber = String(body.orderNumber || '').trim().toUpperCase() || null;
  const subject = String(body.subject || '').trim();
  const message = String(body.message || '').trim();

  if (!name || !email.includes('@') || !subject || !message) {
    const err = new Error('Name, valid email, subject, and message are required');
    err.status = 400;
    throw err;
  }

  return { name, email, phone, orderNumber, subject, message };
}

export function validateTicketStatus(status) {
  const clean = String(status || '').trim();
  if (!TICKET_STATUSES.has(clean)) {
    const err = new Error('Invalid support ticket status');
    err.status = 400;
    throw err;
  }
  return clean;
}
