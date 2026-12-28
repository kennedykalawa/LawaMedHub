export function validateSupportForm(form = {}) {
  if (!String(form.name || '').trim()) return 'Your name is required.';
  if (!String(form.email || '').includes('@')) return 'Valid email address is required.';
  if (!String(form.subject || '').trim()) return 'Subject is required.';
  if (!String(form.message || '').trim()) return 'Please describe how we can help.';
  return '';
}
