import { X } from '../../shared/icons.jsx';
import { computeCartTotals } from './cart-pricing.js';
import { CartItemRow } from './CartItemRow.jsx';
import { CartSummary } from './CartSummary.jsx';
import { PromoCodeBox } from './PromoCodeBox.jsx';
import './cart.css';

export function CartDrawer({
  isOpen,
  items = [],
  promo,
  onClose,
  onUpdateQty,
  onRemove,
  onApplyPromo,
  onCheckout,
}) {
  if (!isOpen) return null;

  const totals = computeCartTotals(items, promo?.amount || 0);

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3 style={{ fontSize: '1.12rem' }}>Your Supply Cart ({items.length})</h3>
          <button
            type="button"
            onClick={onClose}
            style={{ border: 'none', background: 'var(--bg-page)', padding: '6px', borderRadius: '999px', cursor: 'pointer' }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '36px' }}>
              Your cart is empty. Add medical supplies from the Shop.
            </p>
          ) : (
            items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onUpdateQty={onUpdateQty}
                onRemove={onRemove}
              />
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <PromoCodeBox
              subtotal={totals.subtotal}
              appliedCode={promo?.code}
              onApply={onApplyPromo}
            />
            <CartSummary
              subtotal={totals.subtotal}
              discountAmount={totals.discountAmount}
              total={totals.total}
              onCheckout={onCheckout}
            />
          </div>
        )}
      </aside>
    </div>
  );
}
