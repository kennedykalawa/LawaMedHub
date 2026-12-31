import { getStockStatus } from './stock-alerts.js';

export function StockBadge({ stockQty }) {
  const stock = getStockStatus(stockQty);
  if (stock.level === 'ok') return null;

  return (
    <span
      className="cat-pill"
      style={{
        color: stock.color,
        borderColor: stock.color,
        fontSize: '0.74rem',
        padding: '2px 8px',
        cursor: 'default',
      }}
    >
      {stock.label}
    </span>
  );
}
