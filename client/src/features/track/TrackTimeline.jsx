import { formatEventTime, formatOrderStatusLabel } from './track-format.js';
import { getStepIndex, TRACK_FLOW_STEPS } from './track-steps.js';

export function TrackTimeline({ status, events = [] }) {
  const currentIdx = getStepIndex(status);

  return (
    <div style={{ display: 'grid', gap: '18px' }}>
      <div className="progress-steps">
        {TRACK_FLOW_STEPS.map((step, idx) => {
          const cls = idx < currentIdx ? 'done' : idx === currentIdx ? 'current' : '';
          return (
            <div key={step.id} className={`progress-step ${cls}`}>
              {step.label}
            </div>
          );
        })}
      </div>

      <div className="timeline-list">
        {events.map((ev, idx) => (
          <div key={ev.id || idx} className="timeline-entry">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '0.9rem' }}>
                {formatOrderStatusLabel(ev.status)}
              </strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {formatEventTime(ev.created_at)}
              </span>
            </div>
            {ev.location && (
              <span style={{ display: 'block', fontSize: '0.82rem', color: 'var(--brand-teal)', fontWeight: 600 }}>
                {ev.location}
              </span>
            )}
            {ev.note && <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{ev.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
