import { useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { saveOrderRef } from '../../shared/order-history.js';
import { computeCartTotals } from '../cart/cart-pricing.js';
import { BulkOrderNotice } from './BulkOrderNotice.jsx';
import { BulkQuoteForm } from './BulkQuoteForm.jsx';
import { CheckoutItemsSummary } from './CheckoutItemsSummary.jsx';
import { DeliverySelector } from './DeliverySelector.jsx';
import { estimateDeliveryFee } from './order-delivery.js';
import { validateCheckoutForm } from './order-validation.js';
import { OrderSuccessCard } from './OrderSuccessCard.jsx';
import './order.css';

export function OrderPage({ cartItems = [], promo, onClearCart, onNavigateToTrack, onGoShop }) {
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    organizationName: '',
    deliveryMethod: 'COURIER',
    deliveryAddress: '',
    deliveryNotes: '',
    orderType: 'STANDARD',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState(null);
  const [mode, setMode] = useState(cartItems.length > 0 ? 'checkout' : 'rfq');

  const totals = computeCartTotals(cartItems, promo?.amount || 0);
  const deliveryFee = estimateDeliveryFee(form.deliveryMethod, totals.subtotal);
  const grandTotal = totals.total + deliveryFee;

  if (placed) {
    return (
      <main className="order-page">
        <OrderSuccessCard
          result={placed}
          onTrack={() => onNavigateToTrack(placed.order.order_number, placed.order.tracking_token)}
        />
      </main>
    );
  }

  if (mode === 'rfq') {
    return (
      <main className="order-page">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <span style={{ color: 'var(--brand-green-dark)', fontWeight: 700, fontSize: '0.88rem' }}>
              BULK ORDERS &amp; CONTRACTS
            </span>
            <h1 style={{ fontSize: '2rem', marginTop: '4px' }}>Bulk Equipment Quote</h1>
          </div>
          {cartItems.length > 0 && (
            <button type="button" className="btn-secondary" onClick={() => setMode('checkout')}>
              Back to Cart Checkout ({cartItems.length})
            </button>
          )}
        </div>
        <BulkQuoteForm />
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="order-page">
        <div className="order-card glass-surface" style={{ textAlign: 'center', justifyItems: 'center' }}>
          <h2>Your Supply Cart is Empty</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Add medical equipment from the catalog or request a formal Bulk Quote for facility contracts.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" className="btn-primary" onClick={onGoShop}>
              Browse Shop
            </button>
            <button type="button" className="btn-secondary" onClick={() => setMode('rfq')}>
              Request Bulk Quote (RFQ)
            </button>
          </div>
        </div>
      </main>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErr = validateCheckoutForm(form);
    if (validationErr) {
      setError(validationErr);
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await apiRequest('/api/orders', {
        method: 'POST',
        body: {
          ...form,
          discountCode: promo?.code || undefined,
          items: cartItems.map((item) => ({ productId: item.id, quantity: item.quantity })),
        },
      });
      saveOrderRef({
        orderNumber: res.order.order_number,
        trackingToken: res.order.tracking_token,
      });
      onClearCart();
      setPlaced(res);
      // Open pre-filled WhatsApp chat directly with the seller.
      window.open(res.whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="order-page">
      <div>
        <span style={{ color: 'var(--brand-green-dark)', fontWeight: 700, fontSize: '0.88rem' }}>
          CHECKOUT &amp; WHATSAPP ORDER
        </span>
        <h1 style={{ fontSize: '2rem', marginTop: '4px' }}>Complete Your Order</h1>
      </div>

      <section className="order-grid">
        <form className="order-card" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="ord-type">Order Mode</label>
            <select
              id="ord-type"
              className="field-input"
              value={form.orderType}
              onChange={(e) => setForm({ ...form, orderType: e.target.value })}
            >
              <option value="STANDARD">Standard Order</option>
              <option value="BULK">Bulk Facility Order</option>
            </select>
          </div>

          <BulkOrderNotice visible={form.orderType === 'BULK'} />

          <div className="field-group">
            <label htmlFor="ord-name">Full Name</label>
            <input
              id="ord-name"
              className="field-input"
              required
              value={form.customerName}
              onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label htmlFor="ord-phone">Phone / WhatsApp Number</label>
            <input
              id="ord-phone"
              className="field-input"
              required
              placeholder="e.g. 0712345678"
              value={form.customerPhone}
              onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label htmlFor="ord-email">Email (for order updates &amp; invoice)</label>
            <input
              id="ord-email"
              type="email"
              className="field-input"
              value={form.customerEmail}
              onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label htmlFor="ord-org">Clinic / Hospital / Organization (Optional)</label>
            <input
              id="ord-org"
              className="field-input"
              value={form.organizationName}
              onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
            />
          </div>

          <DeliverySelector
            value={form.deliveryMethod}
            subtotal={totals.subtotal}
            onChange={(deliveryMethod) => setForm({ ...form, deliveryMethod })}
          />

          <div className="field-group">
            <label htmlFor="ord-addr">Delivery Address / Pickup Note</label>
            <textarea
              id="ord-addr"
              rows={2}
              className="field-input"
              required
              value={form.deliveryAddress}
              onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
            />
          </div>

          <div className="field-group">
            <label htmlFor="ord-notes">Special Instructions (Optional)</label>
            <input
              id="ord-notes"
              className="field-input"
              value={form.deliveryNotes}
              onChange={(e) => setForm({ ...form, deliveryNotes: e.target.value })}
            />
          </div>

          {error && <p style={{ color: 'var(--status-danger)', fontSize: '0.9rem' }}>{error}</p>}

          <button type="submit" className="btn-primary" disabled={submitting} style={{ justifyContent: 'center' }}>
            {submitting ? 'Placing Order...' : 'Place Order & Open WhatsApp'}
          </button>
        </form>

        <CheckoutItemsSummary
          items={cartItems}
          subtotal={totals.subtotal}
          discountAmount={totals.discountAmount}
          deliveryFee={deliveryFee}
          total={grandTotal}
        />
      </section>
    </main>
  );
}
