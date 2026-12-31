import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { AdminStatsBar } from './AdminStatsBar.jsx';
import { CatalogEditModal } from './CatalogEditModal.jsx';
import { CatalogForm } from './CatalogForm.jsx';
import { CatalogTable } from './CatalogTable.jsx';
import { LowStockBanner } from './LowStockBanner.jsx';
import { filterLowStockProducts, sortByStockAsc } from './stock-alerts-filter.js';

export function CatalogManager({ categories = [], token, onCatalogChanged }) {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [onlyLowStock, setOnlyLowStock] = useState(false);

  const load = async () => {
    const res = await apiRequest('/api/products?includeInactive=true', { token });
    setProducts(res.products || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleDelete = async (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    await apiRequest(`/api/products/${id}`, { method: 'DELETE', token });
    if (onCatalogChanged) onCatalogChanged();
  };

  const displayedProducts = onlyLowStock
    ? sortByStockAsc(filterLowStockProducts(products))
    : products;

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Equipment Catalog &amp; Offers</h2>
      <AdminStatsBar products={products} categories={categories} />
      <LowStockBanner
        products={products}
        onlyLowStock={onlyLowStock}
        onToggleOnlyLowStock={() => setOnlyLowStock((prev) => !prev)}
      />
      <CatalogForm
        categories={categories}
        token={token}
        onCreated={() => {
          load();
          if (onCatalogChanged) onCatalogChanged();
        }}
      />
      <CatalogTable products={displayedProducts} onEdit={setEditing} onDelete={handleDelete} />
      <CatalogEditModal
        product={editing}
        token={token}
        onClose={() => setEditing(null)}
        onSaved={() => {
          load();
          if (onCatalogChanged) onCatalogChanged();
        }}
      />
    </section>
  );
}
