import test from 'node:test';
import assert from 'node:assert/strict';
import { buildInvoiceGeneratorPayload } from './orders.invoice.js';

test('buildInvoiceGeneratorPayload maps LMH order, delivery, and logo without tax/pin', () => {
  const payload = buildInvoiceGeneratorPayload({
    order: {
      order_number: 'LMH-1009',
      customer_name: 'Dr. Mercy',
      organization_name: 'Kisumu Care',
      customer_phone: '0711000222',
      customer_email: 'mercy@kisumucare.org',
      delivery_method: 'COLD_CHAIN',
      delivery_address: 'Kisumu Town',
      delivery_fee: 900,
      discount_amount: 250,
      created_at: '2026-12-28T10:00:00Z',
    },
    items: [{ product_name: 'Reagent Kit', quantity: 2, unit_price: 3000 }],
    logoDataUrl: 'data:image/png;base64,AAA',
  });

  assert.equal(payload.docNumber, 'LMH-1009');
  assert.equal(payload.bizName, 'LAWA MEDHUB');
  assert.equal(payload.bizTagline, 'Better Supplies. Better Care.');
  assert.equal(payload.logoDataUrl, 'data:image/png;base64,AAA');
  assert.equal(payload.shipping, 900);
  assert.equal(payload.discount, 250);
  assert.equal(payload.taxRate, '');
  assert.equal(payload.deliveryMethod, 'COLD_CHAIN');
  assert.equal(payload.toPhone, '0711000222');
  assert.equal(payload.toEmail, 'mercy@kisumucare.org');
  assert.equal(payload.toAddress, 'Kisumu Town');
});
