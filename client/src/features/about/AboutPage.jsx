import { CertificationsGrid } from './CertificationsGrid.jsx';
import { QualityStandards } from './QualityStandards.jsx';
import { TeamStatsStrip } from './TeamStatsStrip.jsx';
import './about.css';

export function AboutPage({ onShopClick }) {
  return (
    <main className="about-page">
      <section className="about-hero glass-surface">
        <span style={{ color: 'var(--brand-green-dark)', fontWeight: 700, fontSize: '0.88rem' }}>
          ABOUT LAWAMEDHUB
        </span>
        <h1 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', margin: '8px 0 12px' }}>
          Better Supplies. <span className="brand-gradient-text">Better Care.</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '720px', fontSize: '1rem', marginBottom: '20px' }}>
          LawaMedHub bridges medical manufacturers and frontline healthcare providers with reliable
          equipment, transparent pricing, direct WhatsApp order coordination, and verified delivery
          tracking.
        </p>
        <button type="button" className="btn-primary" onClick={onShopClick}>
          Explore Medical Catalog
        </button>
      </section>

      <TeamStatsStrip />
      <CertificationsGrid />
      <QualityStandards />
    </main>
  );
}
