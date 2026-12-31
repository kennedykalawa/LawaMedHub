export const LOW_STOCK_THRESHOLD = 5;

export function getStockStatus(stockQty, threshold = LOW_STOCK_THRESHOLD) {
  const qty = Number(stockQty ?? 0);
  if (qty <= 0) {
    return { level: 'out', label: 'Out of Stock', color: 'var(--status-danger)' };
  }
  if (qty <= threshold) {
    return { level: 'low', label: `Low Stock (${qty})`, color: 'var(--status-warning)' };
  }
  return { level: 'ok', label: 'In Stock', color: 'var(--status-success)' };
}

export function countLowStockProducts(products = [], threshold = LOW_STOCK_THRESHOLD) {
  return products.filter((p) => Number(p.stock_qty ?? 0) <= threshold).length;
}
