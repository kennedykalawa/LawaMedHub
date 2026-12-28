export function getCartItemUnitPrice(item) {
  const base = Number(item.price || 0);
  const offer =
    item.discount_price !== null &&
    item.discount_price !== undefined &&
    Number(item.discount_price) > 0 &&
    Number(item.discount_price) < base
      ? Number(item.discount_price)
      : base;

  const qty = Math.max(1, Number(item.quantity || 1));
  const tiers = Array.isArray(item.bulk_tiers) ? item.bulk_tiers : [];
  const matching = tiers
    .filter((t) => Number(t.min_qty) <= qty)
    .sort((a, b) => Number(b.min_qty) - Number(a.min_qty));

  if (matching.length > 0 && Number(matching[0].unit_price) > 0) {
    return Math.min(offer, Number(matching[0].unit_price));
  }
  return offer;
}

export function computeCartTotals(items = [], discountAmount = 0) {
  const subtotal = items.reduce((sum, item) => {
    return sum + getCartItemUnitPrice(item) * Math.max(1, Number(item.quantity || 1));
  }, 0);

  const safeDiscount = Math.min(subtotal, Math.max(0, Number(discountAmount || 0)));
  return {
    subtotal,
    discountAmount: safeDiscount,
    total: Math.max(0, subtotal - safeDiscount),
  };
}
