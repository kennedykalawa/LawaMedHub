import { useEffect, useState } from 'react';
import { apiRequest } from '../../shared/api-client.js';
import { getSavedOrderRefs } from '../../shared/order-history.js';
import { formatKsh } from '../../shared/storage.js';
import { ConfirmReceivedBox } from './ConfirmReceivedBox.jsx';
import { DeliveryDetailsCard } from './DeliveryDetailsCard.jsx';
import { OrderItemsPreview } from './OrderItemsPreview.jsx';
import { PostReceiptReviewForm } from './PostReceiptReviewForm.jsx';
import { TrackHelpBox } from './TrackHelpBox.jsx';
import { TrackLookupForm } from './TrackLookupForm.jsx';
import { TrackShareLink } from './TrackShareLink.jsx';
import { TrackStatusBadge } from './TrackStatusBadge.jsx';
import { TrackTimeline } from './TrackTimeline.jsx';
import './track.css';

export function TrackOrderPage({ initialTrack }) {
  const [savedRefs] = useState(() => getSavedOrderRefs());
  const [authCreds, setAuthCreds] = useState({ token: initialTrack?.token || '', phoneLast4: '' });
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState('');

  const fetchOrder = async ({ orderNumber, token, phoneLast4 }) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (token) params.set('token', token);
      if (phoneLast4) params.set('phoneLast4', phoneLast4);
      const res = await apiRequest(`/api/orders/track/${encodeURIComponent(orderNumber)}?${params.toString()}`);
      setTrackingData(res);
      setAuthCreds({ token: token || '', phoneLast4: phoneLast4 || '' });
    } catch (err) {
      setError(err.message);
      setTrackingData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialTrack?.orderNumber && initialTrack?.token) {
      fetchOrder(initialTrack);
    } else if (savedRefs.length > 0 && !trackingData) {
      fetchOrder(savedRefs[0]);
    }
  }, [initialTrack?.orderNumber, initialTrack?.token]);

  const handleConfirmReceived = async (note) => {
    if (!trackingData?.order?.order_number) return;
    setConfirming(true);
    setError('');
    try {
      const res = await apiRequest(
        `/api/orders/${encodeURIComponent(trackingData.order.order_number)}/receive`,
        {
          method: 'POST',
          body: {
            token: authCreds.token || undefined,
            phoneLast4: authCreds.phoneLast4 || undefined,
            note,
          },
        }
      );
      setTrackingData((prev) => ({
        ...prev,
        order: res.order,
        events: res.events,
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setConfirming(false);
    }
  };

  return (
    <main className="track-page">
      <div>
        <span style={{ color: 'var(--brand-green-dark)', fontWeight: 700, fontSize: '0.88rem' }}>
          LIVE ORDER TRACKING
        </span>
        <h1 style={{ fontSize: '2rem', marginTop: '4px' }}>Track Your LawaMedHub Order</h1>
      </div>

      <TrackLookupForm
        initialCode={initialTrack?.orderNumber || savedRefs[0]?.orderNumber || ''}
        savedRefs={savedRefs}
        loading={loading}
        onLookup={({ orderNumber, phoneLast4 }) => fetchOrder({ orderNumber, phoneLast4 })}
        onSelectSaved={(ref) => fetchOrder(ref)}
      />

      {error && (
        <div className="track-card" style={{ borderColor: 'rgba(220, 38, 38, 0.3)', color: 'var(--status-danger)' }}>
          {error}
        </div>
      )}

      {trackingData && (
        <>
          <section className="track-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h2 style={{ fontSize: '1.3rem' }}>{trackingData.order.order_number}</h2>
                  <TrackStatusBadge status={trackingData.order.status} />
                  <TrackShareLink
                    orderNumber={trackingData.order.order_number}
                    token={authCreds.token || trackingData.order.tracking_token}
                  />
                </div>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {trackingData.order.customer_name} · {trackingData.order.delivery_method}
                </span>
              </div>
              <strong style={{ fontSize: '1.15rem', color: 'var(--brand-blue)' }}>
                {formatKsh(trackingData.order.total_amount)}
              </strong>
            </div>

            <DeliveryDetailsCard order={trackingData.order} />

            <TrackTimeline status={trackingData.order.status} events={trackingData.events} />

            <OrderItemsPreview items={trackingData.items} />

            <ConfirmReceivedBox
              status={trackingData.order.status}
              receivedAt={trackingData.order.received_at}
              confirming={confirming}
              onConfirm={handleConfirmReceived}
            />

            <TrackHelpBox orderNumber={trackingData.order.order_number} />
          </section>

          {trackingData.order.status === 'received' && (
            <PostReceiptReviewForm
              orderNumber={trackingData.order.order_number}
              defaultName={trackingData.order.customer_name}
              items={trackingData.items}
            />
          )}
        </>
      )}
    </main>
  );
}
