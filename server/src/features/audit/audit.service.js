import * as auditRepo from './audit.repo.js';

export async function recordAudit(entry, repo = auditRepo) {
  return repo.insertAuditLog(entry);
}

export async function getAuditLogs(options = {}, repo = auditRepo) {
  return repo.listAuditLogs(options);
}
