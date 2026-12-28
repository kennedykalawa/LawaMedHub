import { roundMoney } from '../../shared/utils/currency.js';

/**
 * Resolves the effective unit price considering promotional discount_price
 * and quantity-based bulk tiers, picking the lowest valid price for the buyer.
 */
export function resolveEffectiveUnitPrice({ price, discountPrice = null, bulkTiers = [], quantity = 1 }) {
  const base = Number(price);
  let effective = discountPrice !== null && discountPrice !== undefined && Number(discountPrice) > 0
    ? Math.min(base, Number(discountPrice))
    : base;

  const qty = Math.max(1, Number(quantity || 1));
  const sortedTiers = [...bulkTiers]
    .filter((t) => Number(t.min_qty ?? t.minQty) <= qty)
    .sort((a, b) => Number(b.min_qty ?? b.minQty) - Number(a.min_qty ?? a.minQty));

  if (sortedTiers.length > 0) {
    const tierPrice = Number(sortedTiers[0].unit_price ?? sortedTiers[0].unitPrice);
    if (tierPrice > 0) {
      effective = Math.min(effective, tierPrice);
    }
  }

  return roundMoney(effective);
}

export function calculateLineTotal({ price, discountPrice = null, bulkTiers = [], quantity = 1 }) {
  const unitPrice = resolveEffectiveUnitPrice({ price, discountPrice, bulkTiers, quantity });
  return {
    unitPrice,
    lineTotal: roundMoney(unitPrice * Math.max(1, Number(quantity || 1))),
  };
}
