export function buildBuyerWhatsappUrl(phone, orderNumber) {
  const clean = String(phone || '').replace(/[^\d]/g, '');
  if (!clean) return '';
  const text = encodeURIComponent(`Hello, this is LawaMedHub regarding your order ${orderNumber}.`);
  return `https://wa.me/${clean}?text=${text}`;
}
