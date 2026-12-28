import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { CatalogForm } from './CatalogForm.jsx';
import { CatalogTable } from './CatalogTable.jsx';

export function CatalogManager({ categories = [], token, onCatalogChanged }) {
  const [products, setProducts] = useState([]);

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

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Equipment Catalog &amp; Offers</h2>
      <CatalogForm
        categories={categories}
        token={token}
        onCreated={() => {
          load();
          if (onCatalogChanged) onCatalogChanged();
        }}
      />
      <CatalogTable products={products} onDelete={handleDelete} />
    </section>
  );
}
