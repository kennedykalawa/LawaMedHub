import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSupportForm } from './support-validation.js';

test('validateSupportForm validates required support ticket fields', () => {
  assert.match(validateSupportForm({ name: '', email: 'a@b.com', subject: 'Hi', message: 'Help' }), /name/);
  assert.match(validateSupportForm({ name: 'Ada', email: 'bad', subject: 'Hi', message: 'Help' }), /email/);
  assert.equal(validateSupportForm({ name: 'Ada', email: 'a@b.com', subject: 'Hi', message: 'Help' }), '');
});
