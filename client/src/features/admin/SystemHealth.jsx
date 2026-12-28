import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';

export function SystemHealth() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    apiRequest('/api/system/health')
      .then(setHealth)
      .catch(() => setHealth({ status: 'error', db: 'disconnected' }));
  }, []);

  if (!health) return null;

  return (
    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
      <span className="cat-pill">API: {health.status}</span>
      <span className="cat-pill">PostgreSQL: {health.db}</span>
      <span className="cat-pill">Uptime: {health.uptimeSeconds ?? 0}s</span>
    </div>
  );
}
