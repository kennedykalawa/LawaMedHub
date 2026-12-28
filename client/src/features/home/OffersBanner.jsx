import { ArrowRight } from '../../shared/icons.jsx';

export function OffersBanner({ onBulkOrder }) {
  return (
    <section className="offers-banner">
      <div>
        <h2 style={{ fontSize: '1.55rem', marginBottom: '6px' }}>
          Equipping a New Clinic, Lab, or Hospital Ward?
        </h2>
        <p style={{ opacity: 0.92, maxWidth: '600px', fontSize: '0.95rem' }}>
          Get volume discounts, formal email contracts, and scheduled freight delivery for bulk orders.
        </p>
      </div>
      <button
        type="button"
        onClick={onBulkOrder}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          border: 'none',
          borderRadius: '999px',
          padding: '12px 24px',
          background: '#ffffff',
          color: 'var(--brand-blue)',
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        <span>Start Bulk Order / RFQ</span>
        <ArrowRight size={17} />
      </button>
    </section>
  );
}
