import { MessageCircle } from './icons.jsx';

export function WhatsappFloat({ phone = '254799290006' }) {
  const clean = String(phone).replace(/[^\d]/g, '');
  const href = `https://wa.me/${clean}?text=${encodeURIComponent(
    'Hello LawaMedHub Support, I would like assistance with medical supplies.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: 'fixed',
        right: '22px',
        bottom: '22px',
        zIndex: 35,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 18px',
        borderRadius: '999px',
        background: 'linear-gradient(135deg, var(--brand-green-dark), var(--brand-teal))',
        color: '#ffffff',
        fontWeight: 700,
        fontSize: '0.9rem',
        textDecoration: 'none',
        boxShadow: '0 10px 26px rgba(22, 163, 74, 0.35)',
      }}
    >
      <MessageCircle size={19} />
      <span>WhatsApp Desk</span>
    </a>
  );
}
