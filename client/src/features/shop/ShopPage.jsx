import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { CompareBar } from './CompareBar.jsx';
import { CompareModal } from './CompareModal.jsx';
import { toggleCompareProduct } from './compare-helpers.js';
import { FilterBar } from './FilterBar.jsx';
import { ProductGrid } from './ProductGrid.jsx';
import { buildProductQuery, DEFAULT_SHOP_FILTERS } from './shop-filters.js';
import './shop.css';

export function ShopPage({
  categories = [],
  initialCategory = '',
  onInspectProduct,
  onAddToCart,
}) {
  const [filters, setFilters] = useState({
    category: initialCategory,
    search: '',
    certification: '',
    minPrice: '',
    maxPrice: '',
    sort: 'newest',
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [compareItems, setCompareItems] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: initialCategory }));
  }, [initialCategory]);

  useEffect(() => {
    const query = buildProductQuery(filters);
    setLoading(true);
    apiRequest(`/api/products?${query}`)
      .then((res) => setProducts(res.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <main className="shop-page">
      <div>
        <span style={{ color: 'var(--brand-green-dark)', fontWeight: 700, fontSize: '0.88rem' }}>
          MEDICAL EQUIPMENT &amp; CONSUMABLES
        </span>
        <h1 style={{ fontSize: '2rem', marginTop: '4px' }}>Shop LawaMedHub Catalog</h1>
      </div>

      <FilterBar categories={categories} filters={filters} onChange={setFilters} />
      <ProductGrid
        products={products}
        loading={loading}
        onInspect={onInspectProduct}
        onAddToCart={onAddToCart}
        onResetFilters={() => setFilters(DEFAULT_SHOP_FILTERS)}
        compareItems={compareItems}
        onToggleCompare={(product) => setCompareItems((prev) => toggleCompareProduct(prev, product))}
      />

      <CompareBar
        items={compareItems}
        onOpenModal={() => setCompareOpen(true)}
        onRemoveItem={(item) => setCompareItems((prev) => toggleCompareProduct(prev, item))}
        onClear={() => setCompareItems([])}
      />

      <CompareModal
        open={compareOpen}
        items={compareItems}
        onClose={() => setCompareOpen(false)}
        onAddToCart={onAddToCart}
      />
    </main>
  );
}
