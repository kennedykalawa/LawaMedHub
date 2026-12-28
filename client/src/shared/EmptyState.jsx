export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="glass-surface" style={{ padding: '32px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
      <strong style={{ fontSize: '1.05rem' }}>{title}</strong>
      {description && (
        <p style={{ color: 'var(--text-secondary)', marginTop: '6px', fontSize: '0.92rem' }}>{description}</p>
      )}
      {actionLabel && onAction && (
        <button type="button" className="btn-secondary" style={{ marginTop: '14px' }} onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
