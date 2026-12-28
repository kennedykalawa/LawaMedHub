export function validateBulkQuotePayload(body = {}) {
  const contactName = String(body.contactName || '').trim();
  const organizationName = String(body.organizationName || '').trim() || null;
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim();
  const notes = String(body.notes || '').trim() || null;
  const requestedItems = Array.isArray(body.requestedItems) ? body.requestedItems : [];

  if (!contactName || !email.includes('@') || phone.length < 7) {
    const err = new Error('Contact name, valid email, and phone number are required');
    err.status = 400;
    throw err;
  }

  if (requestedItems.length === 0) {
    const err = new Error('At least one requested equipment item is required');
    err.status = 400;
    throw err;
  }

  const normalizedItems = requestedItems
    .map((it) => ({
      name: String(it.name || '').trim(),
      quantity: Math.max(1, Number.parseInt(it.quantity ?? 1, 10) || 1),
      targetNotes: String(it.targetNotes || '').trim() || '',
    }))
    .filter((it) => it.name.length > 0);

  if (normalizedItems.length === 0) {
    const err = new Error('Each requested item must include an equipment name');
    err.status = 400;
    throw err;
  }

  return { contactName, organizationName, email, phone, notes, requestedItems: normalizedItems };
}

const QUOTE_STATUSES = new Set(['submitted', 'quoted', 'accepted', 'rejected']);

export function validateQuoteStatus(status) {
  const clean = String(status || '').trim();
  if (!QUOTE_STATUSES.has(clean)) {
    const err = new Error('Invalid quote status');
    err.status = 400;
    throw err;
  }
  return clean;
}
