import { formatKsh } from '../../shared/storage.js';

export function OrderItemsPreview({ items = [] }) {
  if (items.length === 0) return null;

  return (
    <div style={{ display: 'grid', gap: '8px', borderTop: '1px solid var(--border-subtle)', paddingTop: '14px' }}>
      <strong style={{ fontSize: '0.92rem' }}>Items in This Order ({items.length})</strong>
      {items.map((item) => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
          <span>
            {item.product_name} × {item.quantity}
          </span>
          <strong>{formatKsh(item.line_total)}</strong>
        </div>
      ))}
    </div>
  );
}
