import * as tipsRepo from './tips.repo.js';

export async function getPublishedTips(repo = tipsRepo) {
  return repo.listPublishedTips();
}

export async function getAllTips(repo = tipsRepo) {
  return repo.listAllTips();
}

export async function createHealthTip(payload, repo = tipsRepo) {
  return repo.insertTip(payload);
}

export async function removeHealthTip(id, repo = tipsRepo) {
  const deleted = await repo.deleteTipById(id);
  if (!deleted) {
    const err = new Error('Health tip not found');
    err.status = 404;
    throw err;
  }
  return { deleted: true };
}
