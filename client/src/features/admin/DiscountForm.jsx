import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { validateDiscountDraft } from './admin-discount-helpers.js';

export function DiscountForm({ token, onCreated }) {
  const [form, setForm] = useState({
    code: '',
    discountType: 'PERCENT',
    value: '',
    minOrderAmount: '0',
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateDiscountDraft(form);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    try {
      const res = await apiRequest('/api/discounts', {
        method: 'POST',
        token,
        body: {
          code: form.code,
          discountType: form.discountType,
          value: Number(form.value),
          minOrderAmount: Number(form.minOrderAmount || 0),
        },
      });
      onCreated(res.discount);
      setForm({ code: '', discountType: 'PERCENT', value: '', minOrderAmount: '0' });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
      <input className="field-input" style={{ width: '160px' }} placeholder="Code (e.g. CLINIC10)" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
      <select className="field-input" style={{ width: '140px' }} value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })}>
        <option value="PERCENT">Percent (%)</option>
        <option value="FIXED">Fixed (KSh)</option>
      </select>
      <input className="field-input" style={{ width: '120px' }} type="number" min="1" placeholder="Value" required value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
      <input className="field-input" style={{ width: '150px' }} type="number" min="0" placeholder="Min Order KSh" value={form.minOrderAmount} onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })} />
      <button type="submit" className="btn-primary" style={{ padding: '9px 16px' }}>Create Offer</button>
      {error && <span style={{ color: 'var(--status-danger)', fontSize: '0.84rem' }}>{error}</span>}
    </form>
  );
}
