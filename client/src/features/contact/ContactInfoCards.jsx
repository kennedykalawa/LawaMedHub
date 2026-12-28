import { Clock, Mail, MapPin, MessageCircle, Phone } from '../../shared/icons.jsx';

export function ContactInfoCards() {
  return (
    <div className="contact-cards">
      <div className="contact-card glass-surface">
        <Phone size={22} color="var(--brand-green-dark)" />
        <div>
          <strong style={{ display: 'block' }}>Sales &amp; Dispatch Line</strong>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>+254 700 000 000</span>
        </div>
      </div>

      <div className="contact-card glass-surface">
        <MessageCircle size={22} color="var(--brand-teal)" />
        <div>
          <strong style={{ display: 'block' }}>Direct WhatsApp Orders</strong>
          <a
            href="https://wa.me/254700000000"
            target="_blank"
            rel="noreferrer"
            style={{ color: 'var(--brand-blue)', fontWeight: 600, fontSize: '0.92rem' }}
          >
            Chat with LawaMedHub Seller Desk
          </a>
        </div>
      </div>

      <div className="contact-card glass-surface">
        <Mail size={22} color="var(--brand-blue)" />
        <div>
          <strong style={{ display: 'block' }}>Bulk Deals &amp; Contracts Email</strong>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>sales@lawamedhub.com</span>
        </div>
      </div>

      <div className="contact-card glass-surface">
        <MapPin size={22} color="var(--brand-teal)" />
        <div>
          <strong style={{ display: 'block' }}>Warehouse &amp; Pickup Hub</strong>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>Nairobi Medical Supply Hub</span>
        </div>
      </div>

      <div className="contact-card glass-surface">
        <Clock size={22} color="var(--brand-green-dark)" />
        <div>
          <strong style={{ display: 'block' }}>Operating Hours</strong>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>Mon–Sat: 8:00 AM – 6:00 PM EAT</span>
        </div>
      </div>
    </div>
  );
}
