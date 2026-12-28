import { ProductCard } from './ProductCard.jsx';

export function ProductGrid({ products = [], loading, onInspect, onAddToCart }) {
  if (loading) {
    return <p style={{ color: 'var(--text-secondary)' }}>Loading medical equipment catalog...</p>;
  }

  if (products.length === 0) {
    return (
      <div className="glass-surface" style={{ padding: '32px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
        <strong>No matching equipment found.</strong>
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          Try clearing your search or price filters, or submit a Bulk Quote for custom sourcing.
        </p>
      </div>
    );
  }

  return (
    <section className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onInspect={onInspect}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}
