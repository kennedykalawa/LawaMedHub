import { CompareChip } from './CompareChip.jsx';
import './compare.css';

export function CompareBar({ items = [], onOpenModal, onRemoveItem, onClear }) {
  if (items.length === 0) return null;

  return (
    <div className="glass-surface compare-bar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <strong style={{ fontSize: '0.9rem' }}>Compare ({items.length}/3):</strong>
        {items.map((item) => (
          <CompareChip key={item.id} item={item} onRemove={onRemoveItem} />
        ))}
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button type="button" className="cat-pill" onClick={onClear}>
          Clear
        </button>
        <button
          type="button"
          className="btn-primary"
          style={{ padding: '8px 16px', fontSize: '0.86rem' }}
          disabled={items.length < 2}
          onClick={onOpenModal}
        >
          {items.length < 2 ? 'Select 1 more to compare' : 'Compare Side-by-Side'}
        </button>
      </div>
    </div>
  );
}
