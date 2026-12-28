import test from 'node:test';
import assert from 'node:assert/strict';
import { generateInvoicePayloadForAdmin } from './orders.invoice.service.js';

test('generateInvoicePayloadForAdmin throws 404 for unknown order id', async () => {
  await assert.rejects(
    () =>
      generateInvoicePayloadForAdmin(
        999,
        {},
        { adminRepo: { findOrderById: async () => null } }
      ),
    /Order not found/
  );
});
