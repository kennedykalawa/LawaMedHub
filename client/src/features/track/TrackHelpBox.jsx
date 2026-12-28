import { MessageCircle } from '../../shared/icons.jsx';

export function TrackHelpBox({ orderNumber }) {
  const href = `https://wa.me/254799290006?text=${encodeURIComponent(
    `Hello LawaMedHub, I need an update on order ${orderNumber}.`
  )}`;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', paddingTop: '8px' }}>
      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        Need to adjust delivery instructions for {orderNumber}?
      </span>
      <a href={href} target="_blank" rel="noreferrer" className="btn-secondary" style={{ textDecoration: 'none', padding: '7px 14px', fontSize: '0.84rem' }}>
        <MessageCircle size={15} />
        <span>Message Dispatch on WhatsApp</span>
      </a>
    </div>
  );
}
