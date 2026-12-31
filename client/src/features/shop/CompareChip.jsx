import { X } from '../../shared/icons.jsx';

export function CompareChip({ item, onRemove }) {
  return (
    <span className="compare-chip">
      <span>{item.name}</span>
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(item)}
          aria-label={`Remove ${item.name} from comparison`}
          style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)', cursor: 'pointer', display: 'inline-flex', padding: 0 }}
        >
          <X size={13} />
        </button>
      )}
    </span>
  );
}
