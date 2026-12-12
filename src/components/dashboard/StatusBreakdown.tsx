
import type { StatusCounts } from "../../lib/ticketStatus";
import type { TicketStatus } from "../../types/tickets";

import { strings } from "../../strings";

import "./StatusBreakdown.css";

type StatusBreakdownProps = {
  counts: StatusCounts;
};

const statuses: TicketStatus[] = [
  "open",
  "in_progress",
  "waiting",
  "resolved",
];

export default function StatusBreakdown({
  counts,
}: StatusBreakdownProps) {
  const total = statuses.reduce(
    (sum, status) => sum + counts[status],
    0,
  );

  return (
    <section
      className="status-breakdown"
      aria-labelledby="status-breakdown-title"
    >
      <div className="status-breakdown__header">
        <h2 id="status-breakdown-title">
          {strings.statusBreakdown.title}
        </h2>

        <span>
          {total} {strings.statusBreakdown.tickets}
        </span>
      </div>

      <div className="status-breakdown__list">
        {statuses.map((status) => {
          const count = counts[status];

          const label =
            strings.statusBreakdown.statuses[status];

          const percentage =
            total > 0 ? (count / total) * 100 : 0;

          return (
            <div
              className="status-breakdown__item"
              key={status}
            >
              <div className="status-breakdown__info">
                <span className="status-breakdown__label">
                  {label}
                </span>

                <span className="status-breakdown__count">
                  {count}
                </span>
              </div>

              <div
                className="status-breakdown__track"
                role="progressbar"
                aria-label={label}
                aria-valuenow={count}
                aria-valuemin={0}
                aria-valuemax={total || 1}
                aria-valuetext={`${count} ${label}`}
              >
                <div
                  className="status-breakdown__bar"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
