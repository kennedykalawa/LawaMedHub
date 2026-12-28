import { CheckCircle2, Mail } from '../../shared/icons.jsx';

export function BulkQuoteSuccess({ quote, onReset }) {
  return (
    <div className="order-card glass-surface" style={{ textAlign: 'center', justifyItems: 'center' }}>
      <CheckCircle2 size={40} color="var(--brand-green-dark)" />
      <h2>Quote Request Submitted: {quote.quote_number}</h2>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '520px' }}>
        Our B2B contracts desk has received your request and emailed a summary. We will send your
        formal proforma quote and contract terms shortly.
      </p>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href="mailto:lawamedhub@gmail.com" className="btn-secondary" style={{ textDecoration: 'none' }}>
          <Mail size={16} />
          <span>Email Contracts Desk</span>
        </a>
        <button type="button" className="btn-primary" onClick={onReset}>
          Submit Another Request
        </button>
      </div>
    </div>
  );
}
