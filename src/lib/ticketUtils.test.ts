import { describe, it, expect } from "vitest";
import { isOverdue } from "./ticketUtils";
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
  dueAt: "2026-12-10T12:00:00Z",
  resolvedAt: null,
  ...overrides,
});

describe("isOverdue", () => {
  it("returns true when an unresolved ticket is past its due date", () => {
    const ticket = createTicket();

    expect(isOverdue(ticket, fixedNow)).toBe(true);
  });

  it("returns false when the ticket is not resolved but its due date is in the future", () => {
    const ticket = createTicket({
      dueAt: "2026-12-12T12:00:00Z",
    });

    expect(isOverdue(ticket, fixedNow)).toBe(false);
  });

  it("returns false when the ticket is resolved", () => {
    const ticket = createTicket({
      status: "resolved",
      resolvedAt: "2026-12-10T11:00:00Z",
    });

    expect(isOverdue(ticket, fixedNow)).toBe(false);
  });

  it("returns false when due date equals the current time", () => {
    const ticket = createTicket({
      dueAt: fixedNow.toISOString(),
    });

    expect(isOverdue(ticket, fixedNow)).toBe(false);
  });
});
