import { Award, BadgeCheck, ShieldCheck } from '../../shared/icons.jsx';

const CERTS = [
  {
    icon: ShieldCheck,
    title: 'ISO 13485 Sourced',
    text: 'Equipment and consumables sourced from audited quality-managed medical manufacturers.',
  },
  {
    icon: BadgeCheck,
    title: 'CE & FDA Compliant',
    text: 'Clear regulatory documentation and downloadable spec sheets on diagnostic & theatre gear.',
  },
  {
    icon: Award,
    title: 'Warranty & Calibration',
    text: 'Manufacturer-backed warranties and post-delivery support for clinics and laboratories.',
  },
];

export function CertificationsGrid() {
  return (
    <section className="cert-grid">
      {CERTS.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="cert-card">
            <Icon size={26} color="var(--brand-teal)" />
            <h3 style={{ marginTop: '12px', marginBottom: '6px', fontSize: '1.08rem' }}>{item.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{item.text}</p>
          </div>
        );
      })}
    </section>
  );
}
