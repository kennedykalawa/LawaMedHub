export function buildBulkQuoteEmail({ quoteNumber, contactName, organizationName, email, phone, requestedItems = [], notes }) {
  const itemLines = requestedItems
    .map((it, idx) => `${idx + 1}. ${it.name} — Qty: ${it.quantity}${it.targetNotes ? ` (${it.targetNotes})` : ''}`)
    .join('\n');

  const text = [
    `New Bulk Quote / Contract Request: ${quoteNumber}`,
    `Contact: ${contactName}`,
    organizationName ? `Facility/Org: ${organizationName}` : null,
    `Email: ${email}`,
    `Phone: ${phone}`,
    '',
    'Requested Equipment:',
    itemLines,
    notes ? `\nContract Notes:\n${notes}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');

  return {
    subject: `[LawaMedHub Bulk RFQ] ${quoteNumber} — ${organizationName || contactName}`,
    text,
  };
}
