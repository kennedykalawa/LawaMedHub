import test from 'node:test';
import assert from 'node:assert/strict';
import { getApiUrl, getAssetUrl } from './api-client.js';

test('getApiUrl and getAssetUrl normalize relative API paths', () => {
  assert.equal(getApiUrl('/api/health').endsWith('/api/health'), true);
  assert.equal(getAssetUrl('img_123').endsWith('/api/images/img_123'), true);
  assert.equal(getAssetUrl(''), '');
});
