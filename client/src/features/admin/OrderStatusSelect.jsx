import { useState } from 'react';

const STATUSES = [
  'pending',
  'confirmed',
  'invoiced',
  'packed',
  'in_transit',
  'delivered',
  'received',
  'cancelled',
];

export function OrderStatusSelect({ currentStatus, onUpdate }) {
  const [status, setStatus] = useState(currentStatus);
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onUpdate({ status, location, note });
      setLocation('');
      setNote('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
      <select className="field-input" style={{ width: 'auto' }} value={status} onChange={(e) => setStatus(e.target.value)}>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s.replace('_', ' ')}
          </option>
        ))}
      </select>
      <input
        className="field-input"
        style={{ width: '160px' }}
        placeholder="Location (optional)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <input
        className="field-input"
        style={{ width: '190px' }}
        placeholder="Tracking note (optional)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button type="button" className="btn-secondary" style={{ padding: '8px 14px' }} disabled={saving} onClick={handleSave}>
        {saving ? 'Saving...' : 'Update Status'}
      </button>
    </div>
  );
}
