export function summarizeVisitorPages(events = []) {
  const counts = {};
  for (const ev of events) {
    const page = ev.page || 'unknown';
    counts[page] = (counts[page] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([page, total]) => ({ page, total }))
    .sort((a, b) => b.total - a.total);
}
