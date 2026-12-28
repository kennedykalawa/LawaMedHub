import { ProductCard } from '../shop/ProductCard.jsx';

export function FeaturedProducts({ products = [], onInspectProduct, onAddToCart, onViewAll }) {
  const featured = products.filter((p) => p.is_featured).slice(0, 4);
  const items = featured.length > 0 ? featured : products.slice(0, 4);

  if (items.length === 0) return null;

  return (
    <section>
      <div className="section-header">
        <div>
          <h2 style={{ fontSize: '1.6rem' }}>Featured Equipment &amp; Offers</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            Top clinical picks ready for immediate dispatch.
          </p>
        </div>
        <button type="button" className="btn-secondary" onClick={onViewAll}>
          View Full Catalog
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '18px' }}>
        {items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onInspect={onInspectProduct}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
