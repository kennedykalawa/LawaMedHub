import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { BadgeCheck, Star } from '../../shared/icons.jsx';

export function ProductReviewsBox({ productId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!productId) return;
    apiRequest(`/api/reviews/product/${productId}`)
      .then((res) => setReviews(res.reviews || []))
      .catch(() => setReviews([]));
  }, [productId]);

  return (
    <div style={{ display: 'grid', gap: '10px' }}>
      <h4 style={{ fontSize: '0.98rem' }}>Customer Reviews ({reviews.length})</h4>
      {reviews.length === 0 ? (
        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
          No reviews yet. Buyers can rate this item after confirming delivery.
        </p>
      ) : (
        reviews.map((rev) => (
          <div
            key={rev.id}
            style={{
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-page)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <strong style={{ fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                {rev.reviewer_name}
                {rev.is_verified_buyer && (
                  <span style={{ color: 'var(--brand-green-dark)', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                    <BadgeCheck size={13} /> Verified Buyer
                  </span>
                )}
              </strong>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', color: '#d97706', fontWeight: 700, fontSize: '0.84rem' }}>
                <Star size={14} fill="#d97706" /> {rev.rating}/5
              </span>
            </div>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{rev.comment}</p>
          </div>
        ))
      )}
    </div>
  );
}
