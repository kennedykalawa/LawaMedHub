import { env } from '../../shared/config/env.js';
import { sendMail } from '../../shared/utils/mailer.js';
import { buildSupportAlertEmail } from './support.email.js';
import * as supportRepo from './support.repo.js';

export async function createSupportTicket(payload, repo = supportRepo) {
  const ticket = await repo.insertTicket(payload);
  const mail = buildSupportAlertEmail(payload);
  await sendMail({ to: env.sellerEmail, subject: mail.subject, text: mail.text }).catch(() => {});
  return ticket;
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
