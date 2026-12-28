import { Building2 } from '../../shared/icons.jsx';

export function BulkOrderNotice({ visible }) {
  if (!visible) return null;

  return (
    <div
      style={{
        padding: '12px 14px',
        borderRadius: 'var(--radius-sm)',
        background: 'rgba(29, 78, 216, 0.08)',
        border: '1px solid rgba(29, 78, 216, 0.22)',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        fontSize: '0.86rem',
      }}
    >
      <Building2 size={18} color="var(--brand-blue)" style={{ flexShrink: 0, marginTop: '2px' }} />
      <span>
        <strong>Bulk Facility Order:</strong> Volume tier pricing is applied automatically. You can
        finalize delivery schedules and proforma terms directly on WhatsApp after submitting.
      </span>
    </div>
  );
}
