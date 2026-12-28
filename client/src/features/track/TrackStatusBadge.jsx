import { formatOrderStatusLabel } from './track-format.js';

const STATUS_COLORS = {
  pending: { bg: 'rgba(217, 119, 6, 0.12)', color: '#b45309' },
  confirmed: { bg: 'rgba(29, 78, 216, 0.12)', color: '#1d4ed8' },
  invoiced: { bg: 'rgba(13, 148, 136, 0.12)', color: '#0d9488' },
  packed: { bg: 'rgba(13, 148, 136, 0.16)', color: '#0f766e' },
  in_transit: { bg: 'rgba(29, 78, 216, 0.16)', color: '#1d4ed8' },
  delivered: { bg: 'rgba(34, 197, 94, 0.16)', color: '#15803d' },
  received: { bg: 'rgba(22, 163, 74, 0.2)', color: '#15803d' },
  cancelled: { bg: 'rgba(220, 38, 38, 0.12)', color: '#b91c1c' },
};

export function TrackStatusBadge({ status = 'pending' }) {
  const style = STATUS_COLORS[status] || STATUS_COLORS.pending;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: '999px',
        fontSize: '0.78rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        background: style.bg,
        color: style.color,
      }}
    >
      {formatOrderStatusLabel(status)}
    </span>
  );
}
