export function validateContactForm(form = {}) {
  if (!String(form.name || '').trim()) return 'Name or clinic is required.';
  if (!String(form.email || '').includes('@')) return 'Valid email address is required.';
  if (!String(form.subject || '').trim()) return 'Subject is required.';
  if (!String(form.message || '').trim()) return 'Message is required.';
  return '';
}
