import test from 'node:test';
import assert from 'node:assert/strict';
import { buildQuoteHtml } from './quotes.email.html.js';

test('buildQuoteHtml renders quote number and equipment table rows', () => {
  const html = buildQuoteHtml({
    quoteNumber: 'LMH-Q1003',
    contactName: 'Dr. Sam',
    email: 'sam@lab.org',
    phone: '0700112233',
    requestedItems: [{ name: 'Microscope', quantity: 4, targetNotes: 'Binocular' }],
  });
  assert.match(html, /LMH-Q1003/);
  assert.match(html, /<td>Microscope<\/td><td>4<\/td>/);
});
