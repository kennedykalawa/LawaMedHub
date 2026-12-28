export function validateCheckoutForm(form = {}) {
  const name = String(form.customerName || '').trim();
  const phone = String(form.customerPhone || '').replace(/[^\d+]/g, '');
  const address = String(form.deliveryAddress || '').trim();

  if (!name) return 'Full name is required.';
  if (phone.length < 7) return 'Enter a valid phone or WhatsApp number.';
  if (!address) return 'Delivery address or pickup note is required.';
  return '';
}
