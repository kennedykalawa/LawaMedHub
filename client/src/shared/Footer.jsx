import { LawaLogo } from './LawaLogo.jsx';
import { Mail, MapPin, Phone } from './icons.jsx';
import './footer.css';

export function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <LawaLogo size={42} showWordmark />
          <p style={{ marginTop: '14px', color: '#cbd5e1', maxWidth: '340px', fontSize: '0.92rem' }}>
            Trusted medical equipment, diagnostic devices, and clinical consumables for hospitals,
            clinics, pharmacies, and laboratories.
          </p>
        </div>

        <div>
          <h4 className="footer-heading">Storefront</h4>
          <ul className="footer-link-list">
            <li><button type="button" className="footer-link-btn" onClick={() => onNavigate('shop')}>Shop Equipment</button></li>
            <li><button type="button" className="footer-link-btn" onClick={() => onNavigate('track')}>Track Order</button></li>
            <li><button type="button" className="footer-link-btn" onClick={() => onNavigate('about')}>About Us</button></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Support &amp; B2B</h4>
          <ul className="footer-link-list">
            <li><button type="button" className="footer-link-btn" onClick={() => onNavigate('contact')}>Contact Desk</button></li>
            <li><button type="button" className="footer-link-btn" onClick={() => onNavigate('support')}>Customer Support</button></li>
            <li><button type="button" className="footer-link-btn" onClick={() => onNavigate('admin')}>Seller Portal</button></li>
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Reach Us</h4>
          <div style={{ display: 'grid', gap: '10px', fontSize: '0.9rem', color: '#cbd5e1' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={16} color="#22c55e" /> +254 700 000 000
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={16} color="#22c55e" /> sales@lawamedhub.com
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={16} color="#22c55e" /> Nairobi Medical Supply Hub
            </span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} LawaMedHub. All rights reserved.</span>
        <span>Better Supplies. Better Care.</span>
      </div>
    </footer>
  );
}
