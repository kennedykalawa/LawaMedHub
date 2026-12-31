import { EmptyState } from '../../shared/EmptyState.jsx';
import { ProductCard } from './ProductCard.jsx';

export function ProductGrid({
  products = [],
  loading,
  onInspect,
  onAddToCart,
  onResetFilters,
  compareItems = [],
  onToggleCompare,
}) {
  if (loading) {
    return <p style={{ color: 'var(--text-secondary)' }}>Loading medical equipment catalog...</p>;
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No matching equipment found."
        description="Try clearing your search or price filters, or submit a Bulk Quote for custom sourcing."
        actionLabel={onResetFilters ? 'Clear Filters' : undefined}
        onAction={onResetFilters}
      />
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
          onToggleCompare={onToggleCompare}
          isCompared={compareItems.some((c) => c.id === product.id)}
        />
      ))}
    </section>
  );
}
