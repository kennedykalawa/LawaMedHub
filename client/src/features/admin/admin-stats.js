export function summarizeCatalogStats(products = [], categories = []) {
  return {
    totalProducts: products.length,
    featuredProducts: products.filter((p) => p.is_featured).length,
    offerProducts: products.filter((p) => p.discount_price && Number(p.discount_price) < Number(p.price)).length,
    totalCategories: categories.length,
  };
}
