import test from 'node:test';
import assert from 'node:assert/strict';
import { env } from './env.js';

test('env exposes expected default configuration keys', () => {
  assert.equal(typeof env.port, 'number');
  assert.ok(env.invoiceGeneratorUrl.includes('vercel.app'));
});
