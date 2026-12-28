import { CheckCircle2, MessageCircle, Truck } from '../../shared/icons.jsx';
import { OrderWhatsappFallback } from './OrderWhatsappFallback.jsx';

export function OrderSuccessCard({ result, onTrack }) {
  return (
    <section className="order-card glass-surface" style={{ textAlign: 'center', justifyItems: 'center' }}>
      <CheckCircle2 size={44} color="var(--brand-green-dark)" />
      <h2 style={{ fontSize: '1.5rem' }}>Order Placed: {result.order.order_number}</h2>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '520px' }}>
        Your order is saved and ready. Send it on WhatsApp to our seller desk so we can confirm
        stock, payment, and dispatch immediately.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginTop: '8px' }}>
        <a
          href={result.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
          style={{ textDecoration: 'none' }}
        >
          <MessageCircle size={18} />
          <span>Send Order on WhatsApp</span>
        </a>
        <button type="button" className="btn-secondary" onClick={onTrack}>
          <Truck size={18} />
          <span>Track Order Live</span>
        </button>
      </div>

      <OrderWhatsappFallback whatsappUrl={result.whatsappUrl} />
    </section>
  );
}
