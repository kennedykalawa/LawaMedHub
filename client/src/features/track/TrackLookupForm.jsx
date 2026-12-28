import { useState } from 'react';
import { Search } from '../../shared/icons.jsx';

export function TrackLookupForm({ initialCode = '', savedRefs = [], loading, onLookup, onSelectSaved }) {
  const [orderNumber, setOrderNumber] = useState(initialCode);
  const [phoneLast4, setPhoneLast4] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!orderNumber.trim()) return;
    onLookup({ orderNumber: orderNumber.trim().toUpperCase(), phoneLast4: phoneLast4.trim() });
  };

  return (
    <section className="track-card glass-surface">
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
        <div className="track-lookup-row">
          <input
            className="field-input"
            placeholder="Order Code (e.g. LMH-1001)"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            required
          />
          <input
            className="field-input"
            placeholder="Last 4 digits of phone"
            maxLength={4}
            value={phoneLast4}
            onChange={(e) => setPhoneLast4(e.target.value)}
            required
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            <Search size={16} />
            <span>{loading ? 'Checking...' : 'Track Order'}</span>
          </button>
        </div>
      </form>

      {savedRefs.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Recent on this browser:
          </span>
          {savedRefs.map((ref) => (
            <button
              key={ref.orderNumber}
              type="button"
              className="cat-pill"
              onClick={() => onSelectSaved(ref)}
            >
              {ref.orderNumber}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
