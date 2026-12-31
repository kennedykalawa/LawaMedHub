export function getEffectiveComparePrice(product) {
  const base = Number(product?.price || 0);
  const offer = Number(product?.discount_price || 0);
  return offer > 0 && offer < base ? offer : base;
}

export function getComparedBestPriceId(products = []) {
  if (products.length === 0) return null;
  let best = products[0];
  let bestPrice = getEffectiveComparePrice(best);
  for (const item of products.slice(1)) {
    const price = getEffectiveComparePrice(item);
    if (price < bestPrice) {
      best = item;
      bestPrice = price;
    }
  }
  return best.id;
}
