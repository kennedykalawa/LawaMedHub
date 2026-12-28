import { formatKsh } from '../../shared/storage.js';

export function BulkTiersBox({ tiers = [] }) {
  if (!tiers || tiers.length === 0) return null;

  return (
    <div
      style={{
        padding: '12px 14px',
        borderRadius: 'var(--radius-sm)',
        background: 'rgba(34, 197, 94, 0.08)',
        border: '1px solid rgba(22, 163, 74, 0.22)',
      }}
    >
      <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--brand-green-dark)', marginBottom: '6px' }}>
        Bulk Volume Pricing
      </strong>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {tiers.map((tier) => (
          <span
            key={tier.id || tier.min_qty}
            style={{
              background: 'var(--bg-muted)',
              padding: '4px 10px',
              borderRadius: 'var(--radius-pill)',
              fontSize: '0.82rem',
              fontWeight: 600,
              border: '1px solid var(--border-subtle)',
            }}
          >
            {tier.min_qty}+ units: {formatKsh(tier.unit_price)}/ea
          </span>
        ))}
      </div>
    </div>
  );
}
