import { MapPin, Truck } from '../../shared/icons.jsx';

export function DeliveryDetailsCard({ order }) {
  if (!order) return null;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '12px',
        padding: '12px 14px',
        borderRadius: 'var(--radius-sm)',
        background: 'var(--bg-page)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
        <Truck size={17} color="var(--brand-teal)" style={{ marginTop: '2px' }} />
        <div>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'block' }}>Handling Method</span>
          <strong style={{ fontSize: '0.88rem' }}>{order.delivery_method}</strong>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
        <MapPin size={17} color="var(--brand-blue)" style={{ marginTop: '2px' }} />
        <div>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'block' }}>Destination</span>
          <strong style={{ fontSize: '0.88rem' }}>{order.delivery_address}</strong>
        </div>
      </div>
    </div>
  );
}
