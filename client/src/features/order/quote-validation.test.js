import test from 'node:test';
import assert from 'node:assert/strict';
import { validateQuoteForm } from './quote-validation.js';

test('validateQuoteForm validates contact, email, phone, and equipment items', () => {
  assert.match(validateQuoteForm({ contactName: '', email: 'a@b.com', phone: '0712345678' }, [{ name: 'Bed' }]), /Contact name/);
  assert.match(validateQuoteForm({ contactName: 'Ada', email: 'a@b.com', phone: '0712345678' }, []), /at least one/);
  assert.equal(validateQuoteForm({ contactName: 'Ada', email: 'a@b.com', phone: '0712345678' }, [{ name: 'Bed' }]), '');
});
