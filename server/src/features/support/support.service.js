import * as supportRepo from './support.repo.js';

export async function createSupportTicket(payload, repo = supportRepo) {
  return repo.insertTicket(payload);
}

export async function listAllTickets(repo = supportRepo) {
  return repo.listTickets();
}

export async function setTicketStatus(id, status, repo = supportRepo) {
  const updated = await repo.updateTicketStatus(id, status);
  if (!updated) {
    const err = new Error('Support ticket not found');
    err.status = 404;
    throw err;
  }
  return updated;
}
