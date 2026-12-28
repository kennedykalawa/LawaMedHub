import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { summarizeVisitorPages } from './visitor-summary.js';

export function VisitorMonitor({ token }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    apiRequest('/api/visitors', { token })
      .then((res) => setEvents(res.events || []))
      .catch(() => {});
  }, []);

  const summary = summarizeVisitorPages(events);

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Storefront Visitor Monitor</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {summary.map((s) => (
          <div key={s.page} className="admin-order-card" style={{ minWidth: '120px', textAlign: 'center' }}>
            <strong style={{ color: 'var(--brand-blue)' }}>{s.total}</strong>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
              {s.page}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
