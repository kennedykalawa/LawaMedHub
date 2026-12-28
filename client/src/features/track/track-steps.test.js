import test from 'node:test';
import assert from 'node:assert/strict';
import { canConfirmReceived, getStepIndex } from './track-steps.js';

test('getStepIndex maps order statuses to progress index', () => {
  assert.equal(getStepIndex('pending'), 0);
  assert.equal(getStepIndex('in_transit'), 4);
  assert.equal(getStepIndex('received'), 6);
});

test('canConfirmReceived only unlocks once dispatched or delivered', () => {
  assert.equal(canConfirmReceived('pending'), false);
  assert.equal(canConfirmReceived('in_transit'), true);
  assert.equal(canConfirmReceived('delivered'), true);
  assert.equal(canConfirmReceived('received'), false);
});
