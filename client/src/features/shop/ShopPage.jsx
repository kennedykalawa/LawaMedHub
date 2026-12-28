import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { FilterBar } from './FilterBar.jsx';
import { ProductGrid } from './ProductGrid.jsx';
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

  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: initialCategory }));
  }, [initialCategory]);

  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val !== '' && val !== undefined) params.set(key, val);
    });

    setLoading(true);
    apiRequest(`/api/products?${params.toString()}`)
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
      />
    </main>
  );
}
