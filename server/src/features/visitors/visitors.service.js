import * as visitorsRepo from './visitors.repo.js';

export async function recordVisitorEvent(entry, repo = visitorsRepo) {
  return repo.insertVisitorEvent(entry);
}

export async function getRecentVisitorEvents(limit = 100, repo = visitorsRepo) {
  return repo.listRecentVisitorEvents(limit);
}
