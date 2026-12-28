import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';

export function CategoryManager({ categories = [], token, onChanged }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await apiRequest('/api/categories', { method: 'POST', token, body: { name, description } });
      setName('');
      setDescription('');
      if (onChanged) onChanged();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    await apiRequest(`/api/categories/${id}`, { method: 'DELETE', token });
    if (onChanged) onChanged();
  };

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Supply Categories</h2>
      <form onSubmit={handleCreate} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
        <input className="field-input" style={{ width: '210px' }} placeholder="Category Name" required value={name} onChange={(e) => setName(e.target.value)} />
        <input className="field-input" style={{ width: '280px' }} placeholder="Short Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button type="submit" className="btn-primary" style={{ padding: '9px 16px' }}>Add Category</button>
        {error && <span style={{ color: 'var(--status-danger)', fontSize: '0.84rem' }}>{error}</span>}
      </form>

      <div style={{ display: 'grid', gap: '8px' }}>
        {categories.map((cat) => (
          <div key={cat.id} className="admin-order-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row' }}>
            <div>
              <strong>{cat.name}</strong>
              <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{cat.description || cat.slug}</span>
            </div>
            <button type="button" className="cat-pill" style={{ color: 'var(--status-danger)' }} onClick={() => handleDelete(cat.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
