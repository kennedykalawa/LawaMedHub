import test from 'node:test';
import assert from 'node:assert/strict';
import { validateVisitorEventPayload } from './visitors.validation.js';
import { recordVisitorEvent } from './visitors.service.js';

test('validateVisitorEventPayload requires page name', () => {
  assert.throws(() => validateVisitorEventPayload({ page: '' }), /page is required/);
  const valid = validateVisitorEventPayload({ page: 'shop', action: 'filter', sessionId: 's1' });
  assert.equal(valid.page, 'shop');
});

test('recordVisitorEvent forwards event to repository', async () => {
  const saved = await recordVisitorEvent(
    { page: 'home', action: 'page_view' },
    { insertVisitorEvent: async (e) => ({ id: 1, ...e }) }
  );
  assert.equal(saved.page, 'home');
});
