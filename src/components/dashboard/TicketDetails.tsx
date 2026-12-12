import { useEffect } from "react";

import type { Ticket } from "../../types/tickets";
import { strings } from "../../strings";

import "./TicketDetails.css";

type TicketDetailsProps = {
  ticketId: string;
  tickets: Ticket[];
  onClose: () => void;
};

export default function TicketDetails({
  ticketId,
  tickets,
  onClose,
}: TicketDetailsProps) {
  const ticket = tickets.find((item) => item.id === ticketId);

  // Close the panel when Escape is pressed
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!ticket) {
    return null;
  }

  return (
    <aside className="ticket-details" aria-labelledby="ticket-details-title">
      <header className="ticket-details-header">
        <h2 id="ticket-details-title">{strings.ticketDetails.title}</h2>

        <button
          type="button"
          onClick={onClose}
          className="ticket-details-close"
        >
          {strings.ticketDetails.close}
        </button>
      </header>

      <div className="ticket-details-content">
        <DetailField
          label={strings.ticketDetails.fields.id}
          value={ticket.id}
        />

        <DetailField
          label={strings.ticketDetails.fields.title}
          value={ticket.title}
        />

        <DetailField
          label={strings.ticketDetails.fields.requester}
          value={ticket.requester}
        />

        <DetailField
          label={strings.ticketDetails.fields.assignee}
          value={ticket.assignee ?? strings.ticketDetails.unassigned}
        />

        <DetailField
          label={strings.ticketDetails.fields.status}
          value={ticket.status}
        />

        <DetailField
          label={strings.ticketDetails.fields.priority}
          value={ticket.priority}
        />

        <DetailField
          label={strings.ticketDetails.fields.category}
          value={ticket.category}
        />

        <DetailField
          label={strings.ticketDetails.fields.createdAt}
          value={ticket.createdAt}
        />

        <DetailField
          label={strings.ticketDetails.fields.dueAt}
          value={ticket.dueAt}
        />

        <DetailField
          label={strings.ticketDetails.fields.resolvedAt}
          value={ticket.resolvedAt ?? strings.ticketDetails.notResolved}
        />
      </div>
    </aside>
  );
}

type DetailFieldProps = {
  label: string;
  value: string;
};

function DetailField({ label, value }: DetailFieldProps) {
  return (
    <div className="ticket-detail-field">
      <span className="ticket-detail-label">{label}</span>
      <span className="ticket-detail-value">{value}</span>
    </div>
  );
}
