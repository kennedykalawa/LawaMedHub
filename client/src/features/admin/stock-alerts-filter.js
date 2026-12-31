import { LOW_STOCK_THRESHOLD } from './stock-alerts.js';

export function filterLowStockProducts(products = [], threshold = LOW_STOCK_THRESHOLD) {
  return products.filter((p) => Number(p.stock_qty ?? 0) <= threshold);
}

export function sortByStockAsc(products = []) {
  return [...products].sort((a, b) => Number(a.stock_qty ?? 0) - Number(b.stock_qty ?? 0));
}
