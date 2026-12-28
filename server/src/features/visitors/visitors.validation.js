export function validateVisitorEventPayload(body = {}) {
  const page = String(body.page || '').trim().slice(0, 64);
  const action = String(body.action || 'page_view').trim().slice(0, 64);
  const sessionId = String(body.sessionId || '').trim().slice(0, 64) || null;
  const details = body.details && typeof body.details === 'object' ? body.details : null;

  if (!page) {
    const err = new Error('Visitor page is required');
    err.status = 400;
    throw err;
  }

  return { page, action, sessionId, details };
}
