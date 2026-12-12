import type { Ticket } from "../types/tickets";
import { isOverdue } from "./ticketUtils";

// Count all tickets that are not resolved.
export function getOpenTicketsCount(tickets: Ticket[]): number {
  return tickets.filter((ticket) => ticket.status !== "resolved").length;
}

// Count urgent tickets that are not resolved.
export function getUrgentOpenTicketsCount(tickets: Ticket[]): number {
  return tickets.filter(
    (ticket) => ticket.priority === "urgent" && ticket.status !== "resolved",
  ).length;
}

// Count all overdue unresolved tickets.
export function getOverdueTicketsCount(
  tickets: Ticket[],
  now: Date = new Date(),
): number {
  return tickets.filter((ticket) => isOverdue(ticket, now)).length;
}

// Count tickets resolved within the last 7 days.
export function getResolvedLast7DaysCount(
  tickets: Ticket[],
  now: Date = new Date(),
): number {
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  return tickets.filter((ticket) => {
    if (ticket.status !== "resolved" || ticket.resolvedAt === null) {
      return false;
    }

    const resolvedDate = new Date(ticket.resolvedAt);

    return resolvedDate >= sevenDaysAgo && resolvedDate <= now;
  }).length;
}
