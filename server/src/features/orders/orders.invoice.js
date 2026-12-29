/**
 * Builds the exact JSON payload expected by Invoice-Receipt-Generator
 * using LawaMedHub branding, LMH-xxxx docNumber, and delivery details.
 */
export function buildInvoiceGeneratorPayload({ order, items = [], logoDataUrl = '', docType = 'Invoice', sellerInfo = {} }) {
  const deliveryLine = [
    order.delivery_method ? `Delivery: ${order.delivery_method}` : null,
    order.delivery_address ? `Address: ${order.delivery_address}` : null,
    order.customer_phone ? `Phone: ${order.customer_phone}` : null,
    order.customer_email ? `Email: ${order.customer_email}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    bizName: sellerInfo.bizName || 'LAWA MEDHUB',
    bizTagline: sellerInfo.bizTagline || 'Better Supplies. Better Care.',
    bizPhone: sellerInfo.bizPhone || '0799290006',
    bizEmail: sellerInfo.bizEmail || 'lawamedhub@gmail.com',
    bizPayment: sellerInfo.bizPayment || 'M-Pesa / Bank Transfer on Confirmation',
    currency: 'KSh',
    logoDataUrl,
    fromName: sellerInfo.bizName || 'LAWA MEDHUB',
    toName: order.organization_name
      ? `${order.organization_name} (${order.customer_name})`
      : order.customer_name,
    toPhone: order.customer_phone || '',
    toEmail: order.customer_email || '',
    toAddress: order.delivery_address || '',
    deliveryMethod: order.delivery_method || '',
    toDetail: '',
    docDate: new Date(order.created_at || Date.now()).toISOString().slice(0, 10),
    docNumber: order.order_number,
    shipping: Number(order.delivery_fee || 0),
    discount: Number(order.discount_amount || 0),
    taxRate: '',
    autoIncrement: false,
    docNotes: order.delivery_notes || 'Thank you for choosing LawaMedHub. Better Supplies. Better Care.',
    items: items.map((it) => ({
      name: String(it.product_name || it.name || ''),
      qty: Number(it.quantity || 1),
      price: Number(it.unit_price || 0),
    })),
    docType: docType === 'Receipt' ? 'Receipt' : 'Invoice',
  };
}
