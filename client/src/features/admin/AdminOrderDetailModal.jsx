import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { X } from '../../shared/icons.jsx';
import { formatKsh } from '../../shared/storage.js';

export function AdminOrderDetailModal({ orderId, token, onClose }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!orderId) return;
    apiRequest(`/api/orders/admin/${orderId}`, { token })
      .then(setData)
      .catch(() => setData(null));
  }, [orderId]);

  if (!orderId) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>{data?.order?.order_number || `Order #${orderId}`}</h3>
          <button type="button" className="cat-pill" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {!data ? (
          <p style={{ color: 'var(--text-secondary)' }}>Loading order details...</p>
        ) : (
          <div style={{ display: 'grid', gap: '14px' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <strong>{data.order.customer_name}</strong> · {data.order.customer_phone}
              <div>Delivery: {data.order.delivery_method} — {data.order.delivery_address}</div>
              {data.order.delivery_notes && <div>Notes: {data.order.delivery_notes}</div>}
            </div>

            <div style={{ display: 'grid', gap: '6px' }}>
              <strong>Line Items</strong>
              {data.items.map((it) => (
                <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                  <span>{it.product_name} × {it.quantity}</span>
                  <strong>{formatKsh(it.line_total)}</strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
