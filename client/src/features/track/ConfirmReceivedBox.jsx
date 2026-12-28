import { useState } from 'react';
import { CheckCircle2 } from '../../shared/icons.jsx';
import { canConfirmReceived } from './track-steps.js';

export function ConfirmReceivedBox({ status, receivedAt, onConfirm, confirming }) {
  const [note, setNote] = useState('');

  if (status === 'received') {
    return (
      <div
        style={{
          padding: '14px 16px',
          borderRadius: 'var(--radius-sm)',
          background: 'rgba(34, 197, 94, 0.12)',
          border: '1px solid rgba(22, 163, 74, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <CheckCircle2 size={20} color="var(--brand-green-dark)" />
        <div>
          <strong style={{ color: 'var(--brand-green-dark)' }}>Goods Confirmed Received</strong>
          {receivedAt && (
            <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Confirmed on {new Date(receivedAt).toLocaleString()}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (!canConfirmReceived(status)) {
    return null;
  }

  return (
    <div
      style={{
        padding: '16px',
        borderRadius: 'var(--radius-sm)',
        background: 'rgba(29, 78, 216, 0.06)',
        border: '1px solid rgba(29, 78, 216, 0.2)',
        display: 'grid',
        gap: '10px',
      }}
    >
      <strong>Have your medical supplies arrived?</strong>
      <input
        className="field-input"
        placeholder="Optional condition note (e.g. All seals intact)"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button
        type="button"
        className="btn-primary"
        disabled={confirming}
        onClick={() => onConfirm(note)}
        style={{ justifySelf: 'start' }}
      >
        <CheckCircle2 size={17} />
        <span>{confirming ? 'Confirming...' : 'Confirm Goods Received'}</span>
      </button>
    </div>
  );
}
