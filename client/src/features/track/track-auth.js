export function buildTrackingParams({ token, phoneLast4 }) {
  const params = new URLSearchParams();
  if (token) params.set('token', token);
  if (phoneLast4) params.set('phoneLast4', phoneLast4);
  return params.toString();
}
