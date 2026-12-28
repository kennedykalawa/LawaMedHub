export const SUPPORT_STATUSES = ['open', 'in_progress', 'resolved'];

export function countOpenTickets(tickets = []) {
  return tickets.filter((t) => t.status !== 'resolved').length;
}
