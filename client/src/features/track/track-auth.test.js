import test from 'node:test';
import assert from 'node:assert/strict';
import { buildTrackingParams } from './track-auth.js';

test('buildTrackingParams serializes token and phoneLast4', () => {
  assert.equal(buildTrackingParams({ token: 'tr_123' }), 'token=tr_123');
  assert.equal(buildTrackingParams({ phoneLast4: '5678' }), 'phoneLast4=5678');
});
