import type { Ticket } from "../types/tickets";

export interface TicketFilters {
  status: Ticket["status"] | "all";
  priority: Ticket["priority"] | "all";
  category: Ticket["category"] | "all";
  search: string;
}

export const defaultFilters: TicketFilters = {
  status: "all",
  priority: "all",
  category: "all",
  search: "",
};

export function filterTickets(
  tickets: Ticket[],
  filters: TicketFilters,
): Ticket[] {
  const searchTerm = filters.search.trim().toLowerCase();

  return tickets.filter((ticket) => {
    const matchesStatus =
      filters.status === "all" || ticket.status === filters.status;

    const matchesPriority =
      filters.priority === "all" || ticket.priority === filters.priority;

    const matchesCategory =
      filters.category === "all" || ticket.category === filters.category;

    const matchesSearch =
      searchTerm === "" ||
      ticket.title.toLowerCase().includes(searchTerm) ||
      ticket.id.toLowerCase().includes(searchTerm);

    return matchesStatus && matchesPriority && matchesCategory && matchesSearch;
  });
}
