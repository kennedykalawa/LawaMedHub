import { apiRequest } from './api-client.js';

const SESSION_KEY = 'lmh_visitor_session';

function getSessionId() {
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `ses_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function trackEvent(page, action, details = {}) {
  apiRequest('/api/visitors', {
    method: 'POST',
    body: {
      sessionId: getSessionId(),
      page,
      action,
      details,
    },
  }).catch(() => {
    // Analytics must never interrupt customer browsing.
  });
}
