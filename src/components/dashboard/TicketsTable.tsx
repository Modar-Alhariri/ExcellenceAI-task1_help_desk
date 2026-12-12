import { useState } from "react";

import type { Ticket } from "../../types/tickets";
import { sortTickets, type SortConfig } from "../../lib/ticketSorting";

import { strings } from "../../strings";
import TicketDetails from "./TicketDetails";

import "./TicketsTable.css";

type TicketTableProps = {
  tickets: Ticket[];
};

type Column = {
  key: keyof Ticket;
  label: string;
};

export default function TicketTable({ tickets }: TicketTableProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: "id",
    direction: "asc",
  });

  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  const sortedTickets = sortTickets(tickets, sortConfig);

  const columns: Column[] = [
    { key: "id", label: strings.ticketTable.columns.id },
    { key: "title", label: strings.ticketTable.columns.title },
    { key: "requester", label: strings.ticketTable.columns.requester },
    { key: "assignee", label: strings.ticketTable.columns.assignee },
    { key: "status", label: strings.ticketTable.columns.status },
    { key: "priority", label: strings.ticketTable.columns.priority },
    { key: "dueAt", label: strings.ticketTable.columns.dueDate },
  ];

  function handleSort(key: keyof Ticket) {
    setSortConfig((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc" ? "desc" : "asc",
    }));
  }

  function getSortIndicator(key: keyof Ticket) {
    if (sortConfig.key !== key) {
      return "↕";
    }

    return sortConfig.direction === "asc" ? "↑" : "↓";
  }

  function handleClose() {
    setSelectedTicketId(null);
  }

  if (tickets.length === 0) {
    return <div className="ticket-empty">{strings.ticketTable.empty}</div>;
  }

  return (
    <div className="ticket-table-container">
      <table className="ticket-table">
        <thead>
          <tr>
            {columns.map((column) => {
              const isSorted = sortConfig.key === column.key;

              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={
                    isSorted
                      ? sortConfig.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  <button
                    type="button"
                    className="sort-button"
                    onClick={() => handleSort(column.key)}
                    aria-label={`${strings.ticketTable.sortBy} ${column.label}`}
                  >
                    {column.label}

                    <span aria-hidden="true">
                      {getSortIndicator(column.key)}
                    </span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody>
          {sortedTickets.map((ticket) => (
            <tr
              key={ticket.id}
              onClick={() => setSelectedTicketId(ticket.id)}
              className="ticket-row"
            >
              <td className="ticket-id">{ticket.id}</td>

              <td className="ticket-title">{ticket.title}</td>

              <td>{ticket.requester}</td>

              <td>
                {ticket.assignee || (
                  <span className="ticket-unassigned">
                    {strings.ticketTable.unassigned}
                  </span>
                )}
              </td>

              <td>
                <span className="ticket-badge ticket-status">
                  {ticket.status}
                </span>
              </td>

              <td>
                <span className="ticket-badge ticket-priority">
                  {ticket.priority}
                </span>
              </td>

              <td>{ticket.dueAt}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedTicketId && (
        <TicketDetails
          ticketId={selectedTicketId}
          tickets={tickets}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
