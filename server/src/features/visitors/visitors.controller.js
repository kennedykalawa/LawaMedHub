import * as visitorsService from './visitors.service.js';
import { validateVisitorEventPayload } from './visitors.validation.js';

export async function track(req, res, next) {
  try {
    const payload = validateVisitorEventPayload(req.body);
    const event = await visitorsService.recordVisitorEvent({
      ...payload,
      ipAddress: req.ip || null,
      userAgent: String(req.headers['user-agent'] || '').slice(0, 255) || null,
    });
    res.status(201).json({ event });
  } catch (err) {
    next(err);
  }
}

export async function list(req, res, next) {
  try {
    const events = await visitorsService.getRecentVisitorEvents(req.query.limit);
    res.json({ events });
  } catch (err) {
    next(err);
  }
}
