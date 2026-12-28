import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBuyerWhatsappUrl } from './AdminOrderRow.helpers.js';

test('buildBuyerWhatsappUrl formats buyer WhatsApp link with LMH order code', () => {
  const url = buildBuyerWhatsappUrl('+254712345678', 'LMH-1005');
  assert.ok(url.startsWith('https://wa.me/254712345678?text='));
  assert.match(decodeURIComponent(url), /LMH-1005/);
});
