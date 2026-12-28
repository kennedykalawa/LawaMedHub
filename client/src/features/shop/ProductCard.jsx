import { getAssetUrl } from '../../shared/api-client.js';
import { Package, ShoppingCart } from '../../shared/icons.jsx';
import { formatKsh } from '../../shared/storage.js';
import { DeliveryBadge } from './DeliveryBadge.jsx';

export function ProductCard({ product, onInspect, onAddToCart }) {
  const hasOffer =
    product.discount_price !== null &&
    product.discount_price !== undefined &&
    Number(product.discount_price) > 0 &&
    Number(product.discount_price) < Number(product.price);

  const activePrice = hasOffer ? product.discount_price : product.price;

  return (
    <article className="product-card">
      <div className="product-thumb" onClick={() => onInspect(product)}>
        {hasOffer && <span className="offer-badge">Offer</span>}
        {product.certification && <span className="cert-badge">{product.certification}</span>}
        {product.image_id ? (
          <img src={getAssetUrl(product.image_id)} alt={product.name} />
        ) : (
          <Package size={44} color="var(--brand-teal)" />
        )}
      </div>

      <div className="product-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--brand-teal)' }}>
            {product.category_name || 'Medical Supply'} · {product.sku}
          </span>
          <DeliveryBadge handlingType={product.handling_type} />
        </div>

        <h3
          onClick={() => onInspect(product)}
          style={{ fontSize: '1.02rem', cursor: 'pointer', lineHeight: 1.3 }}
        >
          {product.name}
        </h3>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
          <strong style={{ fontSize: '1.08rem', color: 'var(--brand-blue)' }}>
            {formatKsh(activePrice)}
          </strong>
          {hasOffer && (
            <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
              {formatKsh(product.price)}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', paddingTop: '8px' }}>
          <button
            type="button"
            className="btn-primary"
            style={{ flex: 1, justifyContent: 'center', padding: '9px 12px', fontSize: '0.86rem' }}
            onClick={() => onAddToCart(product, 1)}
            disabled={Number(product.stock_qty) <= 0}
          >
            <ShoppingCart size={15} />
            <span>{Number(product.stock_qty) > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
          </button>
          <button
            type="button"
            className="btn-secondary"
            style={{ padding: '9px 12px', fontSize: '0.84rem' }}
            onClick={() => onInspect(product)}
          >
            Specs
          </button>
        </div>
      </div>
    </article>
  );
}
