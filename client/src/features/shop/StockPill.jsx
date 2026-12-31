import { getStockStatus } from '../admin/stock-alerts.js';

export function StockPill({ stockQty }) {
  const stock = getStockStatus(stockQty);
  if (stock.level === 'ok') return null;

  return (
    <span
      className="cat-pill"
      style={{
        color: stock.color,
        borderColor: stock.color,
        fontSize: '0.78rem',
        padding: '3px 10px',
        cursor: 'default',
      }}
    >
      {stock.level === 'low' ? `Only ${stockQty} left` : 'Out of Stock'}
    </span>
  );
}
