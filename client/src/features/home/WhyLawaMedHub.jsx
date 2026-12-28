import { CheckCircle2 } from '../../shared/icons.jsx';

const REASONS = [
  'Direct WhatsApp coordination with our supply desk for rapid confirmation',
  'Transparent bulk tier pricing for hospitals, clinics, and laboratories',
  'Verified buyer reviews tied to completed LMH deliveries',
  'Dedicated cold-chain and heavy freight handling options',
];

export function WhyLawaMedHub() {
  return (
    <section className="glass-surface" style={{ padding: '28px 30px', borderRadius: 'var(--radius-lg)' }}>
      <h2 style={{ fontSize: '1.45rem', marginBottom: '14px' }}>Why Healthcare Providers Choose LawaMedHub</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
        {REASONS.map((text) => (
          <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <CheckCircle2 size={18} color="var(--brand-green-dark)" style={{ flexShrink: 0, marginTop: '3px' }} />
            <span style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
