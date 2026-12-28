import test from 'node:test';
import assert from 'node:assert/strict';
import { createSupportTicket, setTicketStatus } from './support.service.js';

test('createSupportTicket persists ticket and setTicketStatus throws 404 when missing', async () => {
  const created = await createSupportTicket(
    { name: 'Clinic B', email: 'b@clinic.org', subject: 'Order help', message: 'Check ETA' },
    { insertTicket: async (t) => ({ id: 4, status: 'open', ...t }) }
  );
  assert.equal(created.status, 'open');

  await assert.rejects(
    () => setTicketStatus(404, 'resolved', { updateTicketStatus: async () => null }),
    /Support ticket not found/
  );
});
