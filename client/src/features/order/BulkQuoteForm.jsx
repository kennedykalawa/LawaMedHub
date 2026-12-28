import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { BulkQuoteSuccess } from './BulkQuoteSuccess.jsx';
import { validateQuoteForm } from './quote-validation.js';

export function BulkQuoteForm() {
  const [form, setForm] = useState({
    contactName: '',
    organizationName: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [items, setItems] = useState([{ name: '', quantity: 10, targetNotes: '' }]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState(null);

  if (submittedQuote) {
    return (
      <BulkQuoteSuccess
        quote={submittedQuote}
        onReset={() => {
          setSubmittedQuote(null);
          setItems([{ name: '', quantity: 10, targetNotes: '' }]);
        }}
      />
    );
  }

  const updateItem = (idx, key, val) => {
    setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, [key]: val } : it)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errText = validateQuoteForm(form, items);
    if (errText) {
      setError(errText);
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await apiRequest('/api/quotes', {
        method: 'POST',
        body: {
          ...form,
          requestedItems: items.filter((it) => it.name.trim().length > 0),
        },
      });
      setSubmittedQuote(res.quote);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="order-card" onSubmit={handleSubmit}>
      <div>
        <h2 style={{ fontSize: '1.25rem' }}>Request Formal Bulk Quote / Contract (Email RFQ)</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          For hospital tenders, clinic setups, and recurring consumable contracts.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
        <input className="field-input" placeholder="Contact Name" required value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} />
        <input className="field-input" placeholder="Hospital / Clinic / Org" value={form.organizationName} onChange={(e) => setForm({ ...form, organizationName: e.target.value })} />
        <input className="field-input" type="email" placeholder="Official Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="field-input" placeholder="Phone / WhatsApp" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>

      <div style={{ display: 'grid', gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '0.9rem' }}>Requested Equipment</strong>
          <button
            type="button"
            className="cat-pill"
            onClick={() => setItems((prev) => [...prev, { name: '', quantity: 5, targetNotes: '' }])}
          >
            + Add Line
          </button>
        </div>

        {items.map((item, idx) => (
          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.6fr 1fr auto', gap: '8px' }}>
            <input className="field-input" placeholder="Equipment / Supply Name" value={item.name} onChange={(e) => updateItem(idx, 'name', e.target.value)} />
            <input type="number" min="1" className="field-input" placeholder="Qty" value={item.quantity} onChange={(e) => updateItem(idx, 'quantity', e.target.value)} />
            <input className="field-input" placeholder="Specs / Brand Note" value={item.targetNotes} onChange={(e) => updateItem(idx, 'targetNotes', e.target.value)} />
            {items.length > 1 && (
              <button type="button" className="cat-pill" onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}>
                Remove
              </button>
            )}
          </div>
        ))}
      </div>

      <textarea
        rows={3}
        className="field-input"
        placeholder="Delivery timeline, installation needs, or contract terms..."
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
      />

      {error && <p style={{ color: 'var(--status-danger)', fontSize: '0.88rem' }}>{error}</p>}

      <button type="submit" className="btn-primary" disabled={submitting} style={{ justifySelf: 'start' }}>
        {submitting ? 'Sending RFQ...' : 'Submit Bulk Quote Request'}
      </button>
    </form>
  );
}
