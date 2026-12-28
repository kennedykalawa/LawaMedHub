import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';

export function AuditLogsPanel({ token }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    apiRequest('/api/audit', { token })
      .then((res) => setLogs(res.logs || []))
      .catch(() => {});
  }, []);

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Admin Audit Trail</h2>
      <div style={{ overflowX: 'auto' }}>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Actor</th>
              <th>Action</th>
              <th>Target</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id}>
                <td>{log.actor_username}</td>
                <td><strong>{log.action}</strong></td>
                <td>{log.target || '—'}</td>
                <td>{new Date(log.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
