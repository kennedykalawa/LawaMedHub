import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSupportPayload, validateTicketStatus } from './support.validation.js';

test('validateSupportPayload requires name, valid email, subject, and message', () => {
  assert.throws(() => validateSupportPayload({ name: 'Ada', email: 'bad' }), /required/);
  const valid = validateSupportPayload({
    name: 'Ada',
    email: 'ada@clinic.org',
    orderNumber: 'lmh-1001',
    subject: 'Calibration query',
    message: 'Need manual PDF',
  });
  assert.equal(valid.orderNumber, 'LMH-1001');
});

test('validateTicketStatus rejects invalid status', () => {
  assert.throws(() => validateTicketStatus('closed'), /Invalid support ticket/);
  assert.equal(validateTicketStatus('resolved'), 'resolved');
});
