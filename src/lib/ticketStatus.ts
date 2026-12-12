
import type { Ticket, TicketStatus } from "../types/tickets";

export type StatusCounts = Record<TicketStatus, number>;

export function getTicketStatusCounts(tickets: Ticket[]): StatusCounts {
  return tickets.reduce<StatusCounts>(
    (counts, ticket) => {
      counts[ticket.status] += 1;
      return counts;
    },
    {
      open: 0,
      in_progress: 0,
      waiting: 0,
      resolved: 0,
    },
  );
}
