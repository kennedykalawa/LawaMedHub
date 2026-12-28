import { formatKsh } from '../../shared/storage.js';

export function CartSummary({ subtotal, discountAmount, total, onCheckout }) {
  return (
    <div style={{ display: 'grid', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
        <span>Subtotal</span>
        <span>{formatKsh(subtotal)}</span>
      </div>
      {discountAmount > 0 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--status-success)' }}>
          <span>Promo Discount</span>
          <span>-{formatKsh(discountAmount)}</span>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.05rem', fontWeight: 700 }}>
        <span>Estimated Total</span>
        <span style={{ color: 'var(--brand-blue)' }}>{formatKsh(total)}</span>
      </div>
      <button
        type="button"
        className="btn-primary"
        style={{ width: '100%', justifyContent: 'center', marginTop: '4px' }}
        onClick={onCheckout}
      >
        Proceed to Checkout / WhatsApp Order
      </button>
    </div>
  );
}
