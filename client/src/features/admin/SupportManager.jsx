import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { countOpenTickets, SUPPORT_STATUSES } from './support-status-helpers.js';

export function SupportManager({ token }) {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    apiRequest('/api/support/admin', { token })
      .then((res) => setTickets(res.tickets || []))
      .catch(() => {});
  }, []);

  const handleStatus = async (id, status) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    await apiRequest(`/api/support/admin/${id}/status`, { method: 'PATCH', token, body: { status } });
  };

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>
        Customer Support Tickets ({countOpenTickets(tickets)} open)
      </h2>
      <div style={{ display: 'grid', gap: '10px' }}>
        {tickets.map((t) => (
          <div key={t.id} className="admin-order-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <strong>{t.subject}</strong> {t.order_number ? `(${t.order_number})` : ''}
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {t.name} · {t.email} {t.phone ? `· ${t.phone}` : ''}
                </div>
              </div>
              <select className="field-input" style={{ width: 'auto' }} value={t.status} onChange={(e) => handleStatus(t.id, e.target.value)}>
                {SUPPORT_STATUSES.map((s) => (
                  <option key={s} value={s}>{s.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{t.message}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
