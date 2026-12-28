import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCheckoutPreviewLines } from './order-whatsapp-preview.js';

test('buildCheckoutPreviewLines summarizes items and total', () => {
  const text = buildCheckoutPreviewLines({
    customerName: 'Dr. K',
    deliveryMethod: 'COURIER',
    items: [{ name: 'Stethoscope', price: 3000, quantity: 2 }],
    total: 6350,
  });
  assert.match(text, /Dr\. K/);
  assert.match(text, /Stethoscope x2/);
  assert.match(text, /KSh 6,350\.00/);
});
