import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';

export function ReviewsManager({ token }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    apiRequest('/api/reviews/admin', { token })
      .then((res) => setReviews(res.reviews || []))
      .catch(() => {});
  }, []);

  const handleToggle = async (id, isVisible) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, is_visible: isVisible } : r)));
    await apiRequest(`/api/reviews/${id}/visibility`, { method: 'PATCH', token, body: { isVisible } });
  };

  return (
    <section className="admin-panel">
      <h2 style={{ fontSize: '1.2rem' }}>Customer Reviews ({reviews.length})</h2>
      <div style={{ display: 'grid', gap: '10px' }}>
        {reviews.map((r) => (
          <div key={r.id} className="admin-order-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <strong>
                {r.reviewer_name} · {r.product_name || `Product #${r.product_id}`} ({r.rating}/5)
              </strong>
              <button type="button" className="cat-pill" onClick={() => handleToggle(r.id, !r.is_visible)}>
                {r.is_visible ? 'Hide Review' : 'Show Review'}
              </button>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{r.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
