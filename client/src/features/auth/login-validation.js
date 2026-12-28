export function validateLoginInputs(username, password) {
  if (!String(username || '').trim()) return 'Username is required.';
  if (!String(password || '')) return 'Password is required.';
  return '';
}
