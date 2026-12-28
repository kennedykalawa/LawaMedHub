export function buildSupportAlertEmail(ticket) {
  return {
    subject: `[LawaMedHub Support] ${ticket.subject}${ticket.orderNumber ? ` (${ticket.orderNumber})` : ''}`,
    text: [
      `Customer: ${ticket.name}`,
      `Email: ${ticket.email}`,
      ticket.phone ? `Phone: ${ticket.phone}` : null,
      ticket.orderNumber ? `Order: ${ticket.orderNumber}` : null,
      '',
      ticket.message,
    ]
      .filter((line) => line !== null)
      .join('\n'),
  };
}
