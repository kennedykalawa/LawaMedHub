const STATS = [
  { value: '100%', label: 'Vetted Medical Suppliers' },
  { value: 'LMH-', label: 'Trackable Order Codes' },
  { value: '3 Modes', label: 'Courier, Cold-Chain & Freight' },
];

export function TeamStatsStrip() {
  return (
    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
      {STATS.map((item) => (
        <div
          key={item.label}
          className="glass-surface"
          style={{ padding: '18px 20px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}
        >
          <strong className="brand-gradient-text" style={{ fontSize: '1.45rem', display: 'block' }}>
            {item.value}
          </strong>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{item.label}</span>
        </div>
      ))}
    </section>
  );
}
