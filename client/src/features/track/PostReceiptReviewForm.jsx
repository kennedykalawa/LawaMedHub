import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { Star } from '../../shared/icons.jsx';

export function PostReceiptReviewForm({ orderNumber, defaultName, items = [] }) {
  const [productId, setProductId] = useState(items[0]?.product_id || '');
  const [reviewerName, setReviewerName] = useState(defaultName || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [msg, setMsg] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const reviewable = items.filter((it) => it.product_id);
  if (reviewable.length === 0) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMsg({ type: '', text: '' });
    try {
      await apiRequest('/api/reviews', {
        method: 'POST',
        body: {
          productId: Number(productId || reviewable[0].product_id),
          orderNumber,
          reviewerName,
          rating: Number(rating),
          comment,
        },
      });
      setMsg({ type: 'ok', text: 'Thank you! Your Verified Buyer review is now live.' });
      setComment('');
    } catch (err) {
      setMsg({ type: 'err', text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="track-card" onSubmit={handleSubmit}>
      <h3 style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
        <Star size={18} color="#d97706" fill="#d97706" />
        <span>Rate &amp; Review Your Equipment</span>
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <select
          className="field-input"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        >
          {reviewable.map((it) => (
            <option key={it.id || it.product_id} value={it.product_id}>
              {it.product_name}
            </option>
          ))}
        </select>

        <select className="field-input" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          <option value={5}>5 Stars — Excellent</option>
          <option value={4}>4 Stars — Good</option>
          <option value={3}>3 Stars — Average</option>
          <option value={2}>2 Stars — Fair</option>
          <option value={1}>1 Star — Poor</option>
        </select>
      </div>

      <input
        className="field-input"
        placeholder="Your name or clinic"
        required
        value={reviewerName}
        onChange={(e) => setReviewerName(e.target.value)}
      />

      <textarea
        rows={3}
        className="field-input"
        placeholder="How was the equipment quality and delivery?"
        required
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      {msg.text && (
        <p style={{ color: msg.type === 'ok' ? 'var(--status-success)' : 'var(--status-danger)', fontSize: '0.88rem' }}>
          {msg.text}
        </p>
      )}

      <button type="submit" className="btn-secondary" disabled={submitting} style={{ justifySelf: 'start' }}>
        {submitting ? 'Submitting...' : 'Submit Verified Review'}
      </button>
    </form>
  );
}
