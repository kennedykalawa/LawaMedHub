import { MessageCircle } from '../../shared/icons.jsx';
import { SupportFaqList } from './SupportFaqList.jsx';
import { SupportTicketForm } from './SupportTicketForm.jsx';
import './support.css';

export function SupportPage() {
  return (
    <main className="support-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span style={{ color: 'var(--brand-green-dark)', fontWeight: 700, fontSize: '0.88rem' }}>
            CUSTOMER SUPPORT
          </span>
          <h1 style={{ fontSize: '2rem', marginTop: '4px' }}>LawaMedHub Help &amp; Technical Desk</h1>
        </div>
        <a
          href="https://wa.me/254799290006?text=Hello%20LawaMedHub%20Support"
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          style={{ textDecoration: 'none' }}
        >
          <MessageCircle size={17} />
          <span>Quick WhatsApp Support</span>
        </a>
      </div>

      <section className="support-grid">
        <SupportFaqList />
        <SupportTicketForm />
      </section>
    </main>
  );
}
