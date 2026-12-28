const FAQS = [
  {
    q: 'How do I track my LMH order?',
    a: 'Open Track Order and use the WhatsApp tracking link, or enter your LMH code with the last 4 digits of your phone number.',
  },
  {
    q: 'How do bulk orders and hospital contracts work?',
    a: 'Volume discounts apply automatically on tiered products, or you can submit a Bulk Quote Request for email contract negotiation.',
  },
  {
    q: 'What if an item arrives damaged or needs calibration?',
    a: 'Open a support ticket with your LMH order number or message our WhatsApp Desk immediately for replacement or technician support.',
  },
];

export function SupportFaqList() {
  return (
    <div style={{ display: 'grid', gap: '12px' }}>
      {FAQS.map((item) => (
        <div key={item.q} className="faq-card glass-surface">
          <strong style={{ fontSize: '0.96rem', color: 'var(--brand-blue)' }}>{item.q}</strong>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{item.a}</p>
        </div>
      ))}
    </div>
  );
}
