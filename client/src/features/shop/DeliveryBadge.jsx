const HANDLING_LABELS = {
  STANDARD: { label: 'Courier', color: '#0d9488', bg: 'rgba(13, 148, 136, 0.1)' },
  COLD_CHAIN: { label: 'Cold-Chain', color: '#1d4ed8', bg: 'rgba(29, 78, 216, 0.1)' },
  FREIGHT: { label: 'Heavy Freight', color: '#b45309', bg: 'rgba(217, 119, 6, 0.12)' },
};

export function DeliveryBadge({ handlingType = 'STANDARD' }) {
  const cfg = HANDLING_LABELS[handlingType] || HANDLING_LABELS.STANDARD;
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: '0.72rem',
        fontWeight: 700,
        padding: '2px 8px',
        borderRadius: '999px',
        color: cfg.color,
        background: cfg.bg,
      }}
    >
      {cfg.label}
    </span>
  );
}
