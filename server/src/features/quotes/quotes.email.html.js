export function buildQuoteHtml({ quoteNumber, contactName, organizationName, email, phone, requestedItems = [], notes }) {
  const rows = requestedItems
    .map(
      (it) =>
        `<tr><td>${it.name}</td><td>${it.quantity}</td><td>${it.targetNotes || '—'}</td></tr>`
    )
    .join('');

  return `
    <h2>LawaMedHub Bulk Quote Request: ${quoteNumber}</h2>
    <p><strong>Contact:</strong> ${contactName} (${organizationName || 'N/A'})<br/>
       <strong>Email:</strong> ${email} | <strong>Phone:</strong> ${phone}</p>
    <table border="1" cellpadding="6" cellspacing="0">
      <thead><tr><th>Equipment</th><th>Qty</th><th>Notes</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${notes ? `<p><strong>Contract Notes:</strong> ${notes}</p>` : ''}
  `.trim();
}
