import { Award, BadgeCheck, Clock, Truck } from '../../shared/icons.jsx';

const TRUST_ITEMS = [
  { icon: BadgeCheck, title: 'Certified Devices', desc: 'CE, FDA & ISO vetted suppliers' },
  { icon: Truck, title: 'Tailored Logistics', desc: 'Courier, cold-chain & heavy freight' },
  { icon: Clock, title: 'Same-Day Dispatch', desc: 'Fast Nairobi & regional delivery' },
  { icon: Award, title: 'Bulk Tier Pricing', desc: 'Volume discounts for clinics & labs' },
];

export function TrustStrip() {
  return (
    <section className="trust-strip">
      {TRUST_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="trust-card glass-surface">
            <Icon size={22} color="var(--brand-teal)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', fontSize: '0.95rem' }}>{item.title}</strong>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{item.desc}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
