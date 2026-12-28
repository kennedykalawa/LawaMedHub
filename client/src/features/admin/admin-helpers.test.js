import test from 'node:test';
import assert from 'node:assert/strict';
import { buildInvoiceGeneratorLink, encodePayloadBase64 } from './admin-helpers.js';

test('encodePayloadBase64 and buildInvoiceGeneratorLink produce valid #payload URL', () => {
  const payload = { docNumber: 'LMH-1001', bizName: 'LAWA MEDHUB' };
  const b64 = encodePayloadBase64(payload);
  assert.ok(b64.length > 0);

  const link = buildInvoiceGeneratorLink('https://invoice-receipt-generator-taupe.vercel.app', payload);
  assert.ok(link.startsWith('https://invoice-receipt-generator-taupe.vercel.app/#payload='));
});
