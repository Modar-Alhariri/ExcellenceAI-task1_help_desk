import { describe, expect, it } from "vitest";

import type { Ticket } from "../types/tickets";
import { defaultFilters, filterTickets } from "./ticketFiltering";

const tickets: Ticket[] = [
  {
    id: "T-101",
    title: "Printer issue",
    requester: "Ahmad",
    assignee: "Sara",
    status: "open",
    priority: "urgent",
    category: "hardware",
    createdAt: "2026-12-01T10:00:00Z",
    dueAt: "2026-12-13T10:00:00Z",
    resolvedAt: null,
  },
  {
    id: "T-102",
    title: "Login problem",
    requester: "Omar",
    assignee: "Ali",
    status: "in_progress",
    priority: "medium",
    category: "software",
    createdAt: "2026-12-02T10:00:00Z",
    dueAt: "2026-12-14T10:00:00Z",
    resolvedAt: null,
  },
  {
    id: "T-103",
    title: "Network connection",
    requester: "Lina",
    assignee: "Sara",
    status: "resolved",
    priority: "low",
    category: "network",
    createdAt: "2026-12-03T10:00:00Z",
    dueAt: "2026-12-05T10:00:00Z",
    resolvedAt: "2026-12-05T12:00:00Z",
  },
];

describe("filterTickets", () => {
  it("returns all tickets when no filters are applied", () => {
    expect(filterTickets(tickets, defaultFilters)).toHaveLength(3);
  });

  it("filters tickets by status", () => {
    const result = filterTickets(tickets, {
      ...defaultFilters,
      status: "open",
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("T-101");
  });

  it("filters tickets by priority", () => {
    const result = filterTickets(tickets, {
      ...defaultFilters,
      priority: "urgent",
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("T-101");
  });

  it("filters tickets by category", () => {
    const result = filterTickets(tickets, {
      ...defaultFilters,
      category: "software",
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("T-102");
  });

  it("searches by ticket title", () => {
    const result = filterTickets(tickets, {
      ...defaultFilters,
      search: "printer",
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("T-101");
  });

  it("searches by ticket ID", () => {
    const result = filterTickets(tickets, {
      ...defaultFilters,
      search: "T-102",
    });

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Login problem");
  });

  it("searches without case sensitivity", () => {
    const result = filterTickets(tickets, {
      ...defaultFilters,
      search: "PRINTER",
    });

    expect(result).toHaveLength(1);
  });

  it("combines multiple filters together", () => {
    const result = filterTickets(tickets, {
      status: "open",
      priority: "urgent",
      category: "hardware",
      search: "printer",
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("T-101");
  });

  it("returns an empty array when no tickets match", () => {
    const result = filterTickets(tickets, {
      ...defaultFilters,
      search: "unknown ticket",
    });

    expect(result).toHaveLength(0);
  });

  it("ignores leading and trailing spaces in search", () => {
    const result = filterTickets(tickets, {
      ...defaultFilters,
      search: "  printer  ",
    });

    expect(result).toHaveLength(1);
  });

  it("does not modify the original tickets array", () => {
    const originalTickets = [...tickets];

    filterTickets(tickets, {
      ...defaultFilters,
      status: "open",
    });

    expect(tickets).toEqual(originalTickets);
  });
});
