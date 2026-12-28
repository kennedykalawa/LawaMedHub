export const DEFAULT_SHOP_FILTERS = {
  category: '',
  search: '',
  certification: '',
  minPrice: '',
  maxPrice: '',
  sort: 'newest',
};

export function buildProductQuery(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, val]) => {
    if (val !== '' && val !== undefined && val !== null) {
      params.set(key, String(val));
    }
  });
  return params.toString();
}

export function countActiveFilters(filters = {}) {
  return ['category', 'search', 'certification', 'minPrice', 'maxPrice'].filter(
    (key) => String(filters[key] || '').trim() !== ''
  ).length;
}
