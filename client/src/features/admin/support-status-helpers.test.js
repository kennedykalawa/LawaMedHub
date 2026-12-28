import test from 'node:test';
import assert from 'node:assert/strict';
import { countOpenTickets, SUPPORT_STATUSES } from './support-status-helpers.js';

test('countOpenTickets counts unresolved support tickets', () => {
  assert.equal(
    countOpenTickets([{ status: 'open' }, { status: 'in_progress' }, { status: 'resolved' }]),
    2
  );
  assert.equal(SUPPORT_STATUSES.length, 3);
});
