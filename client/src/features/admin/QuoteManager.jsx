import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { buildQuoteEmailReplyHref, QUOTE_STATUSES } from './quote-status-helpers.js';

export function QuoteManager({ token }) {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    apiRequest('/api/quotes/admin', { token })
      .then((res) => setQuotes(res.quotes || []))
      .catch(() => {});
  }, []);

  const handleStatus = async (id, status) => {
    setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, status } : q)));
    await apiRequest(`/api/quotes/admin/${id}/status`, { method: 'PATCH', token, body: { status } });
  };

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Bulk Quotes &amp; B2B Contracts ({quotes.length})</h2>
      <div style={{ display: 'grid', gap: '12px' }}>
        {quotes.map((q) => (
          <div key={q.id} className="admin-order-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <strong>{q.quote_number}</strong> · {q.organization_name || q.contact_name}
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {q.email} · {q.phone}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <select className="field-input" style={{ width: 'auto' }} value={q.status} onChange={(e) => handleStatus(q.id, e.target.value)}>
                  {QUOTE_STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <a href={buildQuoteEmailReplyHref(q)} className="cat-pill" style={{ textDecoration: 'none' }}>
                  Reply by Email
                </a>
              </div>
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {(q.requested_items || []).map((it, i) => (
                <div key={i}>• {it.name} × {it.quantity} {it.targetNotes ? `(${it.targetNotes})` : ''}</div>
              ))}
              {q.notes && <div style={{ marginTop: '4px' }}>Notes: {q.notes}</div>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
