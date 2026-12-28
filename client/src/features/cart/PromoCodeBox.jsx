import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';

export function PromoCodeBox({ subtotal, appliedCode, onApply }) {
  const [code, setCode] = useState(appliedCode || '');
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [checking, setChecking] = useState(false);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setChecking(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await apiRequest('/api/discounts/validate', {
        method: 'POST',
        body: { code: code.trim(), subtotal },
      });
      onApply({ code: res.discount.code, amount: res.discountAmount });
      setFeedback({ type: 'ok', text: `Applied ${res.discount.code}` });
    } catch (err) {
      onApply({ code: '', amount: 0 });
      setFeedback({ type: 'err', text: err.message });
    } finally {
      setChecking(false);
    }
  };

  return (
    <form onSubmit={handleApply} style={{ display: 'grid', gap: '6px' }}>
      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          className="field-input"
          placeholder="Promo or offer code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button type="submit" className="btn-secondary" disabled={checking} style={{ padding: '8px 14px' }}>
          {checking ? '...' : 'Apply'}
        </button>
      </div>
      {feedback.text && (
        <span style={{ fontSize: '0.8rem', color: feedback.type === 'ok' ? 'var(--status-success)' : 'var(--status-danger)' }}>
          {feedback.text}
        </span>
      )}
    </form>
  );
}
