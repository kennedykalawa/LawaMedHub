export function validateQuoteForm(form = {}, items = []) {
  if (!String(form.contactName || '').trim()) return 'Contact name is required.';
  if (!String(form.email || '').includes('@')) return 'Valid email address is required.';
  if (String(form.phone || '').replace(/[^\d+]/g, '').length < 7) return 'Valid phone number is required.';
  const validItems = (items || []).filter((it) => String(it.name || '').trim().length > 0);
  if (validItems.length === 0) return 'Add at least one equipment item for the quote.';
  return '';
}
