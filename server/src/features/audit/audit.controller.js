import * as auditService from './audit.service.js';

export async function list(req, res, next) {
  try {
    const logs = await auditService.getAuditLogs({ limit: req.query.limit });
    res.json({ logs });
  } catch (err) {
    next(err);
  }
}
