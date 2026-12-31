import { countLowStockProducts } from './stock-alerts.js';

export function LowStockBanner({ products = [], onlyLowStock, onToggleOnlyLowStock }) {
  const count = countLowStockProducts(products);
  if (count === 0) return null;

  return (
    <div
      style={{
        padding: '12px 16px',
        borderRadius: 'var(--radius-sm)',
        background: 'rgba(251, 191, 36, 0.1)',
        border: '1px solid rgba(251, 191, 36, 0.35)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px',
      }}
    >
      <span style={{ fontSize: '0.88rem', color: 'var(--status-warning)', fontWeight: 600 }}>
        {count} equipment item{count === 1 ? '' : 's'} at or below 5 units in stock.
      </span>
      <button type="button" className="cat-pill" onClick={onToggleOnlyLowStock}>
        {onlyLowStock ? 'Show All Equipment' : 'Filter Low Stock Only'}
      </button>
    </div>
  );
}
