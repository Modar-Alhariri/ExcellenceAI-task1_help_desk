import type { Ticket } from "../types/tickets";

export function isOverdue(ticket: Ticket, now: Date = new Date()): boolean {
  if (ticket.status === "resolved") {
    return false;
  }

  return new Date(ticket.dueAt).getTime() < now.getTime();
}
