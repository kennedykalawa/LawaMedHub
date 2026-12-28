import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from './contact-validation.js';

test('validateContactForm validates contact fields', () => {
  assert.match(validateContactForm({ name: '', email: 'a@b.com', subject: 'Hi', message: 'Test' }), /Name/);
  assert.equal(validateContactForm({ name: 'Clinic', email: 'a@b.com', subject: 'Hi', message: 'Test' }), '');
});
