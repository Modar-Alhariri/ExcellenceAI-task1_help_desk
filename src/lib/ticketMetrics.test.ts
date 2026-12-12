import { describe, it, expect } from "vitest";

import {
  getOpenTicketsCount,
  getUrgentOpenTicketsCount,
  getOverdueTicketsCount,
  getResolvedLast7DaysCount,
} from "./ticketMetrics";

import type { Ticket } from "../types/tickets";

const fixedNow = new Date("2026-12-11T12:00:00Z");

const createTicket = (overrides: Partial<Ticket> = {}): Ticket => ({
  id: "T-1042",
  title: "Demo ticket",
  requester: "Demo Requester",
  assignee: "Sample Agent",
  status: "open",
  priority: "medium",
  category: "software",
  createdAt: "2026-12-10T10:00:00Z",
  dueAt: "2026-12-12T12:00:00Z",
  resolvedAt: null,
  ...overrides,
});

describe("getOpenTicketsCount", () => {
  it("counts every ticket except resolved", () => {
    const tickets = [
      createTicket({ status: "open" }),
      createTicket({ status: "in_progress" }),
      createTicket({ status: "waiting" }),
      createTicket({
        status: "resolved",
        resolvedAt: "2026-12-10T11:00:00Z",
      }),
    ];

    expect(getOpenTicketsCount(tickets)).toBe(3);
  });

  it("returns zero for an empty array", () => {
    expect(getOpenTicketsCount([])).toBe(0);
  });
});

describe("getUrgentOpenTicketsCount", () => {
  it("counts only urgent unresolved tickets", () => {
    const tickets = [
      createTicket({ priority: "urgent", status: "open" }),
      createTicket({ priority: "urgent", status: "waiting" }),
      createTicket({ priority: "high", status: "open" }),
      createTicket({
        priority: "urgent",
        status: "resolved",
        resolvedAt: "2026-12-10T11:00:00Z",
      }),
    ];

    expect(getUrgentOpenTicketsCount(tickets)).toBe(2);
  });
});

describe("getOverdueTicketsCount", () => {
  it("counts overdue unresolved tickets only", () => {
    const tickets = [
      createTicket({
        dueAt: "2026-12-10T12:00:00Z",
      }),
      createTicket({
        dueAt: "2026-12-12T12:00:00Z",
      }),
      createTicket({
        status: "resolved",
        dueAt: "2026-12-10T12:00:00Z",
        resolvedAt: "2026-12-10T11:00:00Z",
      }),
    ];

    expect(getOverdueTicketsCount(tickets, fixedNow)).toBe(1);
  });
});

describe("getResolvedLast7DaysCount", () => {
  it("counts tickets resolved within the last 7 days", () => {
    const tickets = [
      createTicket({
        status: "resolved",
        resolvedAt: "2026-12-10T10:00:00Z",
      }),
      createTicket({
        status: "resolved",
        resolvedAt: "2026-12-05T10:00:00Z",
      }),
      createTicket({
        status: "resolved",
        resolvedAt: "2026-12-01T10:00:00Z",
      }),
      createTicket({
        status: "open",
      }),
    ];

    expect(getResolvedLast7DaysCount(tickets, fixedNow)).toBe(2);
  });

  it("returns zero when no tickets were resolved", () => {
    const tickets = [
      createTicket({ status: "open" }),
      createTicket({ status: "waiting" }),
    ];

    expect(getResolvedLast7DaysCount(tickets, fixedNow)).toBe(0);
  });
});
