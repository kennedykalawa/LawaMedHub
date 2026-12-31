export const LOW_STOCK_LIMIT = 5;

export function isLowStock(stockQty, limit = LOW_STOCK_LIMIT) {
  return Number(stockQty ?? 0) <= limit;
}

export function hasSufficientStock(stockQty, requestedQty = 1) {
  return Number(stockQty ?? 0) >= Math.max(1, Number(requestedQty || 1));
}
