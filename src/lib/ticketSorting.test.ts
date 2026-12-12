
import { describe, expect, it } from "vitest";

import type { Ticket } from "../types/tickets";
import { sortTickets } from "./ticketSorting";

const tickets: Ticket[] = [
  {
    id: "T-10",
    title: "Printer issue",
    requester: "Ahmad",
    assignee: "Sara",
    category: "hardware",
    status: "open",
    priority: "low",
    createdAt: "2026-12-10",
    dueAt: "2026-12-20",
    resolvedAt: null,
  },
  {
    id: "T-2",
    title: "Login problem",
    requester: "Omar",
    assignee: null,
    category: "access",
    status: "in_progress",
    priority: "high",
    createdAt: "2026-12-11",
    dueAt: "2026-12-15",
    resolvedAt: null,
  },
  {
    id: "T-3",
    title: "Network issue",
    requester: "Lina",
    assignee: "Ali",
    category: "network",
    status: "resolved",
    priority: "medium",
    createdAt: "2026-12-08",
    dueAt: "2026-12-18",
    resolvedAt: "2026-12-09",
  },
  {
    id: "T-5",
    title: "Network issue",
    requester: "Lina",
    assignee: "Ali",
    category: "network",
    status: "waiting",
    priority: "medium",
    createdAt: "2026-12-08",
    dueAt: "2026-12-18",
    resolvedAt: null,
  },
];

describe("sortTickets", () => {
  it("sorts IDs in ascending order", () => {
    const result = sortTickets(tickets, {
      key: "id",
      direction: "asc",
    });

    expect(result.map((ticket) => ticket.id)).toEqual([
      "T-2",
      "T-3",
      "T-5",
      "T-10",
    ]);
  });

  it("sorts IDs in descending order", () => {
    const result = sortTickets(tickets, {
      key: "id",
      direction: "desc",
    });

    expect(result.map((ticket) => ticket.id)).toEqual([
      "T-10",
      "T-5",
      "T-3",
      "T-2",
    ]);
  });

  it("sorts dates in ascending order", () => {
    const result = sortTickets(tickets, {
      key: "dueAt",
      direction: "asc",
    });

    expect(result.map((ticket) => ticket.id)).toEqual([
      "T-2",
      "T-3",
      "T-5",
      "T-10",
    ]);
  });

  it("sorts priorities in ascending order alphabetically", () => {
    const result = sortTickets(tickets, {
      key: "priority",
      direction: "asc",
    });

    expect(result.map((ticket) => ticket.priority)).toEqual([
      "high",
      "low",
      "medium",
      "medium",
    ]);
  });

  it("keeps unassigned values at the end in descending order", () => {
    const result = sortTickets(tickets, {
      key: "assignee",
      direction: "desc",
    });

    expect(result[result.length - 1].assignee).toBeNull();
  });

  it("keeps unassigned values at the end in ascending order", () => {
    const result = sortTickets(tickets, {
      key: "assignee",
      direction: "asc",
    });

    expect(result[result.length - 1].assignee).toBeNull();
  });

  it("does not mutate the original array", () => {
    const originalOrder = tickets.map((ticket) => ticket.id);

    sortTickets(tickets, {
      key: "id",
      direction: "desc",
    });

    expect(tickets.map((ticket) => ticket.id)).toEqual(
      originalOrder
    );
  });

  it("returns an empty array when there are no tickets", () => {
    const result = sortTickets([], {
      key: "id",
      direction: "asc",
    });

    expect(result).toEqual([]);
  });
});
