import test from 'node:test';
import assert from 'node:assert/strict';
import { setQuoteStatus, submitBulkQuote } from './quotes.service.js';

test('submitBulkQuote saves LMH-Q code and dispatches email notification', async () => {
  const sent = [];
  const res = await submitBulkQuote(
    {
      contactName: 'Dr. Jane',
      organizationName: 'City Clinic',
      email: 'jane@clinic.org',
      phone: '0722334455',
      requestedItems: [{ name: 'Patient Monitor', quantity: 5 }],
      notes: 'Annual contract',
    },
    {
      quotesRepo: {
        async getNextQuoteNumber() {
          return 'LMH-Q1002';
        },
        async insertQuote(q) {
          return { id: 1, quote_number: q.quoteNumber, ...q };
        },
      },
      sendMail: async (mail) => {
        sent.push(mail);
        return { messageId: '1' };
      },
    }
  );

  assert.equal(res.quote.quote_number, 'LMH-Q1002');
  assert.equal(sent.length, 1);
  assert.match(sent[0].subject, /LMH-Q1002/);
});

test('setQuoteStatus throws 404 when quote missing', async () => {
  await assert.rejects(
    () => setQuoteStatus(99, 'quoted', { updateQuoteStatus: async () => null }),
    /Bulk quote not found/
  );
});
