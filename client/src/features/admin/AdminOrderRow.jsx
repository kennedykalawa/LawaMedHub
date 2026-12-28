import { useState } from 'react';
import { ConfirmDialog } from '../../shared/ConfirmDialog.jsx';
import { formatKsh } from '../../shared/storage.js';
import { TrackStatusBadge } from '../track/TrackStatusBadge.jsx';
import { buildBuyerWhatsappUrl } from './AdminOrderRow.helpers.js';
import { GenerateInvoiceButton } from './GenerateInvoiceButton.jsx';
import { OrderStatusSelect } from './OrderStatusSelect.jsx';

export function AdminOrderRow({
  order,
  queueTab,
  role = 'seller',
  token,
  onInspect,
  onUpdateStatus,
  onInvoiceGenerated,
  onTrash,
  onRestore,
  onPurge,
}) {
  const [confirmPurge, setConfirmPurge] = useState(false);

  return (
    <div className="admin-order-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <strong style={{ fontSize: '1.05rem' }}>{order.order_number}</strong>
            <TrackStatusBadge status={order.status} />
            <span className="cat-pill" style={{ cursor: 'default' }}>{order.order_type}</span>
          </div>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            {order.customer_name} · {order.customer_phone} · {order.delivery_method} ({order.delivery_address})
          </span>
        </div>

        <strong style={{ fontSize: '1.08rem', color: 'var(--brand-blue)' }}>
          {formatKsh(order.total_amount)}
        </strong>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
        {queueTab !== 'trash' && (
          <OrderStatusSelect
            currentStatus={order.status}
            onUpdate={(payload) => onUpdateStatus(order.id, payload)}
          />
        )}

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="cat-pill" onClick={() => onInspect(order.id)}>
            View Items
          </button>
          <a
            href={buildBuyerWhatsappUrl(order.customer_phone, order.order_number)}
            target="_blank"
            rel="noreferrer"
            className="cat-pill"
            style={{ textDecoration: 'none' }}
          >
            WhatsApp Buyer
          </a>
          {queueTab !== 'trash' && (
            <GenerateInvoiceButton
              orderId={order.id}
              token={token}
              onGenerated={(updated) => onInvoiceGenerated(updated)}
            />
          )}
          {queueTab !== 'trash' ? (
            <button type="button" className="cat-pill" onClick={() => onTrash(order.id)}>
              Move to Trash
            </button>
          ) : (
            <>
              <button type="button" className="cat-pill" onClick={() => onRestore(order.id)}>
                Restore
              </button>
              {role === 'admin' && (
                <button
                  type="button"
                  className="cat-pill"
                  style={{ color: 'var(--status-danger)' }}
                  onClick={() => setConfirmPurge(true)}
                >
                  Delete Forever
                </button>
              )}
            </>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmPurge}
        title={`Permanently delete ${order.order_number}?`}
        message="This removes the order and its tracking history permanently."
        confirmLabel="Delete Forever"
        onCancel={() => setConfirmPurge(false)}
        onConfirm={() => {
          setConfirmPurge(false);
          onPurge(order.id);
        }}
      />
    </div>
  );
}
