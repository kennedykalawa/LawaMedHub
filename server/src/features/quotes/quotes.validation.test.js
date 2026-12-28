import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBulkQuotePayload, validateQuoteStatus } from './quotes.validation.js';

test('validateBulkQuotePayload requires contact, email, phone, and items', () => {
  assert.throws(() => validateBulkQuotePayload({ contactName: 'Ada' }), /required/);
  assert.throws(
    () => validateBulkQuotePayload({ contactName: 'Ada', email: 'a@b.com', phone: '0712345678', requestedItems: [] }),
    /At least one/
  );

  const valid = validateBulkQuotePayload({
    contactName: 'Dr. Ali',
    organizationName: 'Coast General',
    email: 'ali@coast.org',
    phone: '0712345678',
    requestedItems: [{ name: 'Autoclave', quantity: 2 }],
  });
  assert.equal(valid.requestedItems.length, 1);
});

test('validateQuoteStatus rejects unknown statuses', () => {
  assert.throws(() => validateQuoteStatus('pending'), /Invalid quote status/);
  assert.equal(validateQuoteStatus('quoted'), 'quoted');
});
