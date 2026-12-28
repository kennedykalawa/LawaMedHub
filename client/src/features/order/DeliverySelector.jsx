import { formatKsh } from '../../shared/storage.js';
import { CLIENT_DELIVERY_OPTIONS, estimateDeliveryFee } from './order-delivery.js';

export function DeliverySelector({ value, subtotal, onChange }) {
  return (
    <div className="field-group">
      <label>How Your Supplies Will Reach You</label>
      <div className="delivery-options">
        {CLIENT_DELIVERY_OPTIONS.map((opt) => {
          const fee = estimateDeliveryFee(opt.id, subtotal);
          const selected = value === opt.id;
          return (
            <label key={opt.id} className={`delivery-option ${selected ? 'selected' : ''}`}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="radio"
                  name="deliveryMethod"
                  checked={selected}
                  onChange={() => onChange(opt.id)}
                />
                <div>
                  <strong style={{ display: 'block', fontSize: '0.92rem' }}>{opt.label}</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{opt.desc}</span>
                </div>
              </div>
              <strong style={{ fontSize: '0.88rem', color: 'var(--brand-blue)' }}>
                {fee === 0 ? 'FREE' : formatKsh(fee)}
              </strong>
            </label>
          );
        })}
      </div>
    </div>
  );
}
