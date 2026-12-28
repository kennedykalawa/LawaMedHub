import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSellerWhatsappUrl } from './whatsapp.js';

test('buildSellerWhatsappUrl includes LMH order number, items, and tracking link', () => {
  const url = buildSellerWhatsappUrl({
    sellerPhone: '+254712345678',
    orderNumber: 'LMH-1001',
    trackingUrl: 'https://lawamedhub.vercel.app/?track=LMH-1001&token=tr_abc',
    customerName: 'Dr. Amina',
    customerPhone: '0712000111',
    deliveryMethod: 'COLD_CHAIN',
    deliveryAddress: 'Nairobi Hospital Wing B',
    items: [{ productName: 'Pulse Oximeter', quantity: 2, unitPrice: 3500, lineTotal: 7000 }],
    deliveryFee: 500,
    totalAmount: 7500,
  });

  assert.ok(url.startsWith('https://wa.me/254712345678?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /LMH-1001/);
  assert.match(decoded, /Pulse Oximeter x2/);
  assert.match(decoded, /COLD_CHAIN/);
  assert.match(decoded, /token=tr_abc/);
});
