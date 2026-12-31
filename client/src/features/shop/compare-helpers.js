export const MAX_COMPARE_ITEMS = 3;

export function toggleCompareProduct(list = [], product, max = MAX_COMPARE_ITEMS) {
  if (!product?.id) return list;
  const exists = list.some((item) => item.id === product.id);
  if (exists) {
    return list.filter((item) => item.id !== product.id);
  }
  if (list.length >= max) {
    return [...list.slice(1), product];
  }
  return [...list, product];
}

export function collectSpecKeys(products = []) {
  const keys = new Set();
  for (const p of products) {
    if (p?.specs && typeof p.specs === 'object') {
      Object.keys(p.specs).forEach((k) => keys.add(k));
    }
  }
  return [...keys];
}
