import { formatKsh } from './currency.js';

/**
 * Builds a pre-filled WhatsApp wa.me link to the seller with full order details
 * and a token-protected tracking URL so buyer and seller can chat immediately.
 */
export function buildSellerWhatsappUrl({
  sellerPhone,
  orderNumber,
  trackingUrl,
  customerName,
  customerPhone,
  organizationName,
  deliveryMethod,
  deliveryAddress,
  deliveryNotes,
  items = [],
  discountAmount = 0,
  deliveryFee = 0,
  totalAmount = 0,
}) {
  const cleanPhone = String(sellerPhone || '').replace(/[^\d]/g, '');
  const lines = [
    `*NEW LAWAMEDHUB ORDER: ${orderNumber}*`,
    '',
    `*Customer:* ${customerName}`,
    `*Phone:* ${customerPhone}`,
    organizationName ? `*Facility/Org:* ${organizationName}` : null,
    '',
    '*Items Ordered:*',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.productName || item.name} x${item.quantity} — ${formatKsh(item.lineTotal ?? item.unitPrice * item.quantity)}`
    ),
    '',
    discountAmount > 0 ? `*Discount:* -${formatKsh(discountAmount)}` : null,
    `*Delivery (${deliveryMethod}):* ${formatKsh(deliveryFee)}`,
    `*Total:* ${formatKsh(totalAmount)}`,
    `*Deliver To:* ${deliveryAddress}`,
    deliveryNotes ? `*Notes:* ${deliveryNotes}` : null,
    '',
    trackingUrl ? `*Track Order:* ${trackingUrl}` : null,
  ].filter((line) => line !== null);

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}
