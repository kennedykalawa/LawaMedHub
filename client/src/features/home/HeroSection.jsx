import { ArrowRight, HeartPulse, ShieldCheck, Stethoscope, Truck } from '../../shared/icons.jsx';

export function HeroSection({ onShopClick, onBulkClick }) {
  return (
    <section className="hero-shell">
      <div>
        <div className="hero-pill">
          <HeartPulse size={16} />
          <span>Certified Clinical &amp; Hospital Supply</span>
        </div>
        <h1 className="hero-title">
          Reliable Medical Equipment.{' '}
          <span className="brand-gradient-text">Better Supplies. Better Care.</span>
        </h1>
        <p className="hero-subtitle">
          Built for medical students, practitioners, clinics, and hospitals. Source diagnostic
          monitors, stethoscopes, lab reagents, and consumables with transparent bulk pricing,
          direct WhatsApp ordering, and live delivery tracking.
        </p>
        <div className="hero-cta-row">
          <button type="button" className="btn-primary" onClick={onShopClick}>
            <span>Browse Equipment</span>
            <ArrowRight size={18} />
          </button>
          <button type="button" className="btn-secondary" onClick={onBulkClick}>
            <span>Request Bulk Quote</span>
          </button>
        </div>
      </div>

      <div className="hero-glass-card glass-surface">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Stethoscope size={24} color="var(--brand-green-dark)" />
          <div>
            <strong style={{ display: 'block' }}>Direct Seller Dispatch</strong>
            <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Instant WhatsApp confirmation with LMH order codes
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ShieldCheck size={24} color="var(--brand-teal)" />
          <div>
            <strong style={{ display: 'block' }}>CE, FDA &amp; ISO 13485 Grade</strong>
            <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Downloadable spec sheets &amp; verified clinic reviews
            </span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Truck size={24} color="var(--brand-blue)" />
          <div>
            <strong style={{ display: 'block' }}>Cold-Chain &amp; Freight Ready</strong>
            <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              Courier, refrigerated reagents, or white-glove setup
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
