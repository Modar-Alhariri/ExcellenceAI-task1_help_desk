
import type { Ticket } from "../types/tickets";

export type SortDirection = "asc" | "desc";

export type SortConfig = {
  key: keyof Ticket;
  direction: SortDirection;
};

export function sortTickets(
  tickets: Ticket[],
  sortConfig: SortConfig
): Ticket[] {
  const { key, direction } = sortConfig;

  return [...tickets].sort((a, b) => {
    const firstValue = a[key];
    const secondValue = b[key];

    // Keep missing values at the end in both directions.
    if (firstValue == null && secondValue == null) return 0;
    if (firstValue == null) return 1;
    if (secondValue == null) return -1;

    const comparison =
      typeof firstValue === "number" &&
      typeof secondValue === "number"
        ? firstValue - secondValue
        : String(firstValue).localeCompare(
            String(secondValue),
            undefined,
            {
              numeric: true,
              sensitivity: "base",
            }
          );

    return direction === "asc" ? comparison : -comparison;
  });
}
