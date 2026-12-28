import * as supportService from './support.service.js';
import { validateSupportPayload, validateTicketStatus } from './support.validation.js';

export async function create(req, res, next) {
  try {
    const payload = validateSupportPayload(req.body);
    const ticket = await supportService.createSupportTicket(payload);
    res.status(201).json({ ticket });
  } catch (err) {
    next(err);
  }
}

export async function list(_req, res, next) {
  try {
    const tickets = await supportService.listAllTickets();
    res.json({ tickets });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const status = validateTicketStatus(req.body?.status);
    const ticket = await supportService.setTicketStatus(req.params.id, status);
    res.json({ ticket });
  } catch (err) {
    next(err);
  }
}
