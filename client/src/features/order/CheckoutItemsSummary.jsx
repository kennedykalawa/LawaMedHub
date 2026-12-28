import { formatKsh } from '../../shared/storage.js';
import { getCartItemUnitPrice } from '../cart/cart-pricing.js';

export function CheckoutItemsSummary({ items = [], subtotal, discountAmount, deliveryFee, total }) {
  return (
    <aside className="order-card glass-surface">
      <h3 style={{ fontSize: '1.12rem' }}>Order Summary ({items.length})</h3>
      <div style={{ display: 'grid', gap: '10px' }}>
        {items.map((item) => {
          const unit = getCartItemUnitPrice(item);
          return (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
              <span>
                {item.name} × {item.quantity}
              </span>
              <strong>{formatKsh(unit * item.quantity)}</strong>
            </div>
          );
        })}
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)' }} />

      <div style={{ display: 'grid', gap: '6px', fontSize: '0.92rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Subtotal</span>
          <span>{formatKsh(subtotal)}</span>
        </div>
        {discountAmount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--status-success)' }}>
            <span>Promo Discount</span>
            <span>-{formatKsh(discountAmount)}</span>
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Delivery</span>
          <span>{deliveryFee === 0 ? 'FREE' : formatKsh(deliveryFee)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700, paddingTop: '6px' }}>
          <span>Total</span>
          <span style={{ color: 'var(--brand-blue)' }}>{formatKsh(total)}</span>
        </div>
      </div>
    </aside>
  );
}
