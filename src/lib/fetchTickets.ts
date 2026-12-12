import type { Ticket } from "../types/tickets";

export async function fetchTickets(): Promise<Ticket[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const response = await fetch("/tickets.json");

  if (!response.ok) {
    throw new Error("Failed to fetch tickets");
  }

  const tickets: Ticket[] = await response.json();

  return tickets;
}
