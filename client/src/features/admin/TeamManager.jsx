import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';

export function TeamManager({ token, currentAdmin }) {
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({ username: '', password: '', role: 'seller' });
  const [error, setError] = useState('');

  const load = async () => {
    const res = await apiRequest('/api/auth/team', { token });
    setMembers(res.members || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await apiRequest('/api/auth/team', { method: 'POST', token, body: form });
      setForm({ username: '', password: '', role: 'seller' });
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggle = async (id, isActive) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, is_active: isActive } : m)));
    await apiRequest(`/api/auth/team/${id}/active`, { method: 'PATCH', token, body: { isActive } });
  };

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Seller Team Accounts</h2>
      {currentAdmin?.role === 'admin' && (
        <form onSubmit={handleCreate} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <input className="field-input" style={{ width: '170px' }} placeholder="Username" required value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
          <input className="field-input" style={{ width: '170px' }} type="password" placeholder="Password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <select className="field-input" style={{ width: '140px' }} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="seller">Seller</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" className="btn-primary" style={{ padding: '9px 16px' }}>Add Member</button>
          {error && <span style={{ color: 'var(--status-danger)', fontSize: '0.84rem' }}>{error}</span>}
        </form>
      )}

      <div style={{ display: 'grid', gap: '8px' }}>
        {members.map((m) => (
          <div key={m.id} className="admin-order-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row' }}>
            <div>
              <strong>{m.username}</strong> <span className="cat-pill">{m.role === 'admin' ? 'Admin' : 'Seller'}</span>
            </div>
            {currentAdmin?.role === 'admin' && m.id !== currentAdmin?.id && (
              <button type="button" className="cat-pill" onClick={() => handleToggle(m.id, !m.is_active)}>
                {m.is_active ? 'Deactivate' : 'Activate'}
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
