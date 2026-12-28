import test from 'node:test';
import assert from 'node:assert/strict';
import { validateDiscountDraft } from './admin-discount-helpers.js';

test('validateDiscountDraft catches invalid code or percent > 100', () => {
  assert.match(validateDiscountDraft({ code: '', value: 10 }), /required/);
  assert.match(validateDiscountDraft({ code: 'MED', discountType: 'PERCENT', value: 150 }), /100%/);
  assert.equal(validateDiscountDraft({ code: 'MED10', discountType: 'PERCENT', value: 10 }), '');
});
