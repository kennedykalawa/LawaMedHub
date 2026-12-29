import { useEffect, useState } from 'react';
import { apiRequest, getApiUrl } from '../../shared/api-client.js';
import { formatKsh } from '../../shared/storage.js';

export function SalesReportPanel({ token }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      const res = await apiRequest(`/api/orders/admin/sales-report?${params.toString()}`, { token });
      setReport(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleDownloadCsv = async () => {
    const params = new URLSearchParams();
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    const res = await fetch(getApiUrl(`/api/orders/admin/sales-report/csv?${params.toString()}`), {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return;
    const text = await res.text();
    const blob = new Blob([text], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lawamedhub-sales-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const summary = report?.summary || {};

  return (
    <section className="admin-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.2rem' }}>Sales &amp; Revenue Report</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <input type="date" className="field-input" style={{ width: 'auto' }} value={from} onChange={(e) => setFrom(e.target.value)} />
          <input type="date" className="field-input" style={{ width: 'auto' }} value={to} onChange={(e) => setTo(e.target.value)} />
          <button type="button" className="btn-secondary" style={{ padding: '8px 14px' }} onClick={load}>
            Filter
          </button>
          <button type="button" className="btn-primary" style={{ padding: '8px 14px' }} onClick={handleDownloadCsv}>
            Export CSV
          </button>
        </div>
      </div>

      {loading ? (
        <p style={{ color: 'var(--text-secondary)' }}>Loading sales report...</p>
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '12px' }}>
            <div className="admin-order-card" style={{ textAlign: 'center' }}>
              <strong style={{ fontSize: '1.25rem', color: 'var(--brand-green)' }}>{formatKsh(summary.total_revenue)}</strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Total Revenue</span>
            </div>
            <div className="admin-order-card" style={{ textAlign: 'center' }}>
              <strong style={{ fontSize: '1.25rem', color: 'var(--brand-blue-light)' }}>{summary.total_orders || 0}</strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Total Orders</span>
            </div>
            <div className="admin-order-card" style={{ textAlign: 'center' }}>
              <strong style={{ fontSize: '1.25rem', color: 'var(--brand-teal)' }}>{formatKsh(summary.avg_order_value)}</strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Avg Order Value</span>
            </div>
            <div className="admin-order-card" style={{ textAlign: 'center' }}>
              <strong style={{ fontSize: '1.25rem', color: 'var(--status-warning)' }}>{formatKsh(summary.total_discounts)}</strong>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Discounts Given</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(report?.byStatus || []).map((row) => (
              <span key={row.status} className="cat-pill">
                {row.status.replace('_', ' ')}: {row.count} ({formatKsh(row.revenue)})
              </span>
            ))}
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Top Selling Equipment</th>
                  <th>Units Sold</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {(report?.topProducts || []).map((p) => (
                  <tr key={p.product_name}>
                    <td><strong>{p.product_name}</strong></td>
                    <td>{p.units_sold}</td>
                    <td>{formatKsh(p.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
