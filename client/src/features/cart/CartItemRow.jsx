import { Minus, Plus, Trash2 } from '../../shared/icons.jsx';
import { formatKsh } from '../../shared/storage.js';
import { getCartItemUnitPrice } from './cart-pricing.js';

export function CartItemRow({ item, onUpdateQty, onRemove }) {
  const unitPrice = getCartItemUnitPrice(item);
  const lineTotal = unitPrice * item.quantity;

  return (
    <div className="cart-item-row">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
        <strong style={{ fontSize: '0.92rem' }}>{item.name}</strong>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name}`}
          style={{ border: 'none', background: 'transparent', color: 'var(--status-danger)', cursor: 'pointer' }}
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="qty-stepper">
          <button type="button" className="qty-btn" onClick={() => onUpdateQty(item.id, item.quantity - 1)}>
            <Minus size={14} />
          </button>
          <span style={{ fontWeight: 700, fontSize: '0.88rem', minWidth: '20px', textAlign: 'center' }}>
            {item.quantity}
          </span>
          <button type="button" className="qty-btn" onClick={() => onUpdateQty(item.id, item.quantity + 1)}>
            <Plus size={14} />
          </button>
        </div>

        <div style={{ textAlign: 'right' }}>
          <strong style={{ fontSize: '0.92rem', color: 'var(--brand-blue)' }}>{formatKsh(lineTotal)}</strong>
          <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {formatKsh(unitPrice)} each
          </span>
        </div>
      </div>
    </div>
  );
}
