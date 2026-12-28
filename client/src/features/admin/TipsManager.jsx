import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';

export function TipsManager({ token }) {
  const [tips, setTips] = useState([]);
  const [form, setForm] = useState({ title: '', category: 'Health Awareness', summary: '', content: '' });
  const [error, setError] = useState('');

  const load = async () => {
    const res = await apiRequest('/api/tips/admin', { token });
    setTips(res.tips || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await apiRequest('/api/tips/admin', { method: 'POST', token, body: form });
      setTips((prev) => [res.tip, ...prev]);
      setForm({ title: '', category: 'Health Awareness', summary: '', content: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setTips((prev) => prev.filter((t) => t.id !== id));
    await apiRequest(`/api/tips/admin/${id}`, { method: 'DELETE', token });
  };

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Did You Know — Health Awareness Posts</h2>

      <form onSubmit={handleCreate} style={{ display: 'grid', gap: '10px', padding: '16px', background: 'var(--bg-muted)', borderRadius: 'var(--radius-md)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '10px' }}>
          <input className="field-input" placeholder="Awareness Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="field-input" placeholder="Category (e.g. Medical Students, Diagnostics)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        </div>
        <input className="field-input" placeholder="Short Key Takeaway (Summary)" required value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} />
        <textarea rows={3} className="field-input" placeholder="Full health awareness explanation..." required value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        {error && <p style={{ color: 'var(--status-danger)', fontSize: '0.86rem' }}>{error}</p>}
        <button type="submit" className="btn-primary" style={{ justifySelf: 'start' }}>Publish Awareness Post</button>
      </form>

      <div style={{ display: 'grid', gap: '10px' }}>
        {tips.map((t) => (
          <div key={t.id} className="admin-order-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div>
                <strong>{t.title}</strong> <span className="cat-pill">{t.category}</span>
              </div>
              <button type="button" className="cat-pill" style={{ color: 'var(--status-danger)' }} onClick={() => handleDelete(t.id)}>
                Delete
              </button>
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{t.summary}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
