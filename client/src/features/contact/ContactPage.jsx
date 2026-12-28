import { ContactForm } from './ContactForm.jsx';
import { ContactInfoCards } from './ContactInfoCards.jsx';
import './contact.css';

export function ContactPage() {
  return (
    <main className="contact-page">
      <div>
        <span style={{ color: 'var(--brand-green-dark)', fontWeight: 700, fontSize: '0.88rem' }}>
          CONTACT LAWAMEDHUB
        </span>
        <h1 style={{ fontSize: '2rem', marginTop: '6px' }}>Get in Touch With Our Supply Desk</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Questions about equipment specs, bulk contracts, or delivery schedules? Reach us directly.
        </p>
      </div>

      <section className="contact-layout">
        <ContactInfoCards />
        <ContactForm />
      </section>
    </main>
  );
}
