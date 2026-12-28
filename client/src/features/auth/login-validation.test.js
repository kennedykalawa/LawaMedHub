import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLoginInputs } from './login-validation.js';

test('validateLoginInputs requires username and password', () => {
  assert.match(validateLoginInputs('', 'abc'), /Username/);
  assert.match(validateLoginInputs('admin', ''), /Password/);
  assert.equal(validateLoginInputs('admin', 'pass123'), '');
});
