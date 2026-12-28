import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { HeartPulse } from '../../shared/icons.jsx';
import './tips.css';

const DEFAULT_TIPS = [
  {
    id: 'default-1',
    title: 'Choosing the Right Stethoscope for Clinical Rotations',
    category: 'Medical Students',
    summary: 'Dual-head acoustic stethoscopes help students hear both high and low-frequency heart sounds.',
    content:
      'Use the diaphragm for crisp lung and normal heart sounds, and the bell for low-pitched murmurs. Proper ear-tip fit improves acoustic isolation significantly.',
  },
  {
    id: 'default-2',
    title: 'Why Pulse Oximeter Accuracy Drops on Cold Fingers',
    category: 'Diagnostics',
    summary: 'Peripheral vasoconstriction reduces pulsatile blood flow and can cause false low SpO2 readings.',
    content:
      'Warm the patient’s hand before clipping the sensor and keep nails free of dark polish for consistent clinical readings.',
  },
];

export function DidYouKnowPage({ onShopClick }) {
  const [tips, setTips] = useState([]);
  const [category, setCategory] = useState('All');

  useEffect(() => {
    apiRequest('/api/tips')
      .then((res) => setTips(res.tips?.length ? res.tips : DEFAULT_TIPS))
      .catch(() => setTips(DEFAULT_TIPS));
  }, []);

  const categories = ['All', ...new Set(tips.map((t) => t.category || 'General Health'))];
  const visible = category === 'All' ? tips : tips.filter((t) => t.category === category);

  return (
    <main className="tips-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span style={{ color: 'var(--brand-green)', fontWeight: 700, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <HeartPulse size={16} /> HEALTH AWARENESS &amp; CLINICAL TIPS
          </span>
          <h1 style={{ fontSize: '2rem', marginTop: '4px' }}>Did You Know?</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            Practical clinical insights, equipment care tips, and health awareness for students and practitioners.
          </p>
        </div>

        <button type="button" className="btn-primary" onClick={onShopClick}>
          Browse Medical Supplies
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`cat-pill ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="tips-grid">
        {visible.map((tip) => (
          <article key={tip.id} className="tip-card glass-surface">
            <span className="cat-pill" style={{ justifySelf: 'start', color: 'var(--brand-green)' }}>
              {tip.category}
            </span>
            <h2 style={{ fontSize: '1.14rem', lineHeight: 1.35 }}>{tip.title}</h2>
            <strong style={{ fontSize: '0.9rem', color: 'var(--brand-blue-light)' }}>{tip.summary}</strong>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{tip.content}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
