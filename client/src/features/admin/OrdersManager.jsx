import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { filterAdminOrders } from './admin-filters.js';
import { AdminOrderDetailModal } from './AdminOrderDetailModal.jsx';
import { AdminOrderRow } from './AdminOrderRow.jsx';
import { OrderQueueTabs } from './OrderQueueTabs.jsx';

export function OrdersManager({ token, role = 'seller' }) {
  const [queueTab, setQueueTab] = useState('active');
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [inspectId, setInspectId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadOrders = async (tab = queueTab) => {
    setLoading(true);
    try {
      const res = await apiRequest(`/api/orders/admin?tab=${tab}`, { token });
      setOrders(res.orders || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders(queueTab);
  }, [queueTab]);

  const handleUpdateStatus = async (id, payload) => {
    // Optimistically update status in UI before server response settles.
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: payload.status } : o)));
    await apiRequest(`/api/orders/admin/${id}/status`, { method: 'PATCH', token, body: payload });
    loadOrders(queueTab);
  };

  const handleTrash = async (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    await apiRequest(`/api/orders/admin/${id}/trash`, { method: 'PATCH', token });
  };

  const handleRestore = async (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    await apiRequest(`/api/orders/admin/${id}/restore`, { method: 'PATCH', token });
  };

  const handlePurge = async (id) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    await apiRequest(`/api/orders/admin/${id}/purge`, { method: 'DELETE', token });
  };

  const visibleOrders = filterAdminOrders(orders, search);

  return (
    <section className="admin-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <h2 style={{ fontSize: '1.2rem' }}>Orders &amp; Invoice Generation</h2>
        <OrderQueueTabs activeQueue={queueTab} onChange={setQueueTab} />
      </div>

      <input
        className="field-input"
        placeholder="Search by LMH code, customer name, or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p style={{ color: 'var(--text-secondary)' }}>Loading orders...</p>
      ) : visibleOrders.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No matching orders in {queueTab}.</p>
      ) : (
        <div style={{ display: 'grid', gap: '12px' }}>
          {visibleOrders.map((order) => (
            <AdminOrderRow
              key={order.id}
              order={order}
              queueTab={queueTab}
              role={role}
              token={token}
              onInspect={setInspectId}
              onUpdateStatus={handleUpdateStatus}
              onInvoiceGenerated={(updated) => {
                if (updated) {
                  setOrders((prev) => prev.map((o) => (o.id === updated.id ? { ...o, ...updated } : o)));
                }
              }}
              onTrash={handleTrash}
              onRestore={handleRestore}
              onPurge={handlePurge}
            />
          ))}
        </div>
      )}

      <AdminOrderDetailModal
        orderId={inspectId}
        token={token}
        onClose={() => setInspectId(null)}
      />
    </section>
  );
}
