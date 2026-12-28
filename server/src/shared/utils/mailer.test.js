import test from 'node:test';
import assert from 'node:assert/strict';
import { sendMail } from './mailer.js';

test('sendMail skips cleanly when SMTP_HOST is not configured', async () => {
  const res = await sendMail({
    to: 'test@example.com',
    subject: 'Test',
    text: 'Hello',
  });
  assert.equal(res.skipped, true);
});
