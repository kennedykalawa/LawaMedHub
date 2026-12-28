import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { normalizeProductFormPayload } from './admin-catalog-helpers.js';
import { BulkTiersInput } from './BulkTiersInput.jsx';

export function CatalogForm({ categories = [], token, onCreated }) {
  const [form, setForm] = useState({
    categoryId: '',
    sku: '',
    name: '',
    description: '',
    certification: '',
    price: '',
    discountPrice: '',
    stockQty: '10',
    handlingType: 'STANDARD',
    isFeatured: false,
  });
  const [imageFile, setImageFile] = useState(null);
  const [specFile, setSpecFile] = useState(null);
  const [bulkTiers, setBulkTiers] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const uploadAsset = async (file) => {
    if (!file) return null;
    const fd = new FormData();
    fd.append('file', file);
    const res = await apiRequest('/api/images', { method: 'POST', token, body: fd, isFormData: true });
    return res.asset.id;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const [imageId, specSheetId] = await Promise.all([
        uploadAsset(imageFile),
        uploadAsset(specFile),
      ]);

      const res = await apiRequest('/api/products', {
        method: 'POST',
        token,
        body: normalizeProductFormPayload(form, bulkTiers, imageId, specSheetId),
      });
      onCreated(res.product);
      setBulkTiers([]);
      setForm({
        categoryId: '',
        sku: '',
        name: '',
        description: '',
        certification: '',
        price: '',
        discountPrice: '',
        stockQty: '10',
        handlingType: 'STANDARD',
        isFeatured: false,
      });
      setImageFile(null);
      setSpecFile(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px', padding: '16px', background: 'var(--bg-page)', borderRadius: 'var(--radius-md)' }}>
      <h3 style={{ fontSize: '1.05rem' }}>Add Medical Equipment / Supply</h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
        <input className="field-input" placeholder="SKU (e.g. MON-500)" required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
        <input className="field-input" placeholder="Equipment Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <select className="field-input" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <input className="field-input" type="number" min="1" placeholder="Price (KSh)" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input className="field-input" type="number" min="1" placeholder="Offer Price (Optional)" value={form.discountPrice} onChange={(e) => setForm({ ...form, discountPrice: e.target.value })} />
        <input className="field-input" type="number" min="0" placeholder="Stock Qty" value={form.stockQty} onChange={(e) => setForm({ ...form, stockQty: e.target.value })} />
        <input className="field-input" placeholder="Certification (CE, FDA, ISO)" value={form.certification} onChange={(e) => setForm({ ...form, certification: e.target.value })} />
        <select className="field-input" value={form.handlingType} onChange={(e) => setForm({ ...form, handlingType: e.target.value })}>
          <option value="STANDARD">Standard Courier</option>
          <option value="COLD_CHAIN">Cold-Chain</option>
          <option value="FREIGHT">Heavy Freight</option>
        </select>
      </div>

      <textarea rows={2} className="field-input" placeholder="Equipment description & key clinical specs..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

      <BulkTiersInput tiers={bulkTiers} onChange={setBulkTiers} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
        <label style={{ fontSize: '0.84rem' }}>
          Product Image (PNG/JPG):{' '}
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
        </label>
        <label style={{ fontSize: '0.84rem' }}>
          Spec Sheet (PDF):{' '}
          <input type="file" accept="application/pdf" onChange={(e) => setSpecFile(e.target.files?.[0] || null)} />
        </label>
        <label style={{ fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
          Featured on Landing
        </label>
      </div>

      {error && <p style={{ color: 'var(--status-danger)', fontSize: '0.86rem' }}>{error}</p>}

      <button type="submit" className="btn-primary" disabled={saving} style={{ justifySelf: 'start' }}>
        {saving ? 'Uploading & Saving...' : 'Save Equipment'}
      </button>
    </form>
  );
}
