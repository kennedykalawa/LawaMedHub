import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBulkQuoteEmail } from './quotes.email.js';

test('buildBulkQuoteEmail formats subject and requested equipment lines', () => {
  const email = buildBulkQuoteEmail({
    quoteNumber: 'LMH-Q1001',
    contactName: 'Grace',
    organizationName: 'Eldoret Lab',
    email: 'grace@eldoret.org',
    phone: '0711223344',
    requestedItems: [{ name: 'Centrifuge', quantity: 3, targetNotes: '240V' }],
    notes: 'Need delivery next month',
  });

  assert.match(email.subject, /LMH-Q1001/);
  assert.match(email.subject, /Eldoret Lab/);
  assert.match(email.text, /Centrifuge — Qty: 3 \(240V\)/);
});
