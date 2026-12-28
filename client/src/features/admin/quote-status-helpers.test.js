import test from 'node:test';
import assert from 'node:assert/strict';
import { buildQuoteEmailReplyHref, QUOTE_STATUSES } from './quote-status-helpers.js';

test('buildQuoteEmailReplyHref creates mailto link with LMH-Q subject', () => {
  const href = buildQuoteEmailReplyHref({ quote_number: 'LMH-Q1001', email: 'buyer@clinic.org' });
  assert.ok(href.startsWith('mailto:buyer@clinic.org?subject='));
  assert.match(decodeURIComponent(href), /LMH-Q1001/);
  assert.equal(QUOTE_STATUSES.length, 4);
});
