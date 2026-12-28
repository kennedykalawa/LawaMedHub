import test from 'node:test';
import assert from 'node:assert/strict';
import { buildSupportAlertEmail } from './support.email.js';

test('buildSupportAlertEmail includes orderNumber in subject when provided', () => {
  const mail = buildSupportAlertEmail({
    name: 'Clinic A',
    email: 'a@clinic.org',
    orderNumber: 'LMH-1001',
    subject: 'Delivery ETA',
    message: 'Checking courier status',
  });
  assert.match(mail.subject, /LMH-1001/);
  assert.match(mail.text, /Checking courier status/);
});
