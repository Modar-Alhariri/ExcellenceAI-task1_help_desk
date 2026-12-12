// import type { Ticket } from "../../types/tickets";
import type { TicketFilters } from "../../lib/ticketFiltering";

import { strings } from "../../strings";

import "./filter&serach.css";

interface FilterSearchProps {
  filters: TicketFilters;
  onFilterChange: <K extends keyof TicketFilters>(
    key: K,
    value: TicketFilters[K],
  ) => void;
  onClear: () => void;
}

function FilterSearch({ filters, onFilterChange, onClear }: FilterSearchProps) {
  const hasActiveFilters =
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.category !== "all" ||
    filters.search.trim() !== "";

  return (
    <section
      className="ticket-filters"
      aria-label={strings.filters.sectionLabel}
    >
      <div className="filter-search">
        <label htmlFor="ticket-search">{strings.filters.searchLabel}</label>

        <input
          id="ticket-search"
          type="search"
          value={filters.search}
          placeholder={strings.filters.searchPlaceholder}
          onChange={(event) => onFilterChange("search", event.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter">{strings.filters.statusLabel}</label>

        <select
          id="status-filter"
          value={filters.status}
          onChange={(event) =>
            onFilterChange(
              "status",
              event.target.value as TicketFilters["status"],
            )
          }
        >
          <option value="all">{strings.filters.allStatuses}</option>
          <option value="open">{strings.filters.statusOptions.open}</option>
          <option value="in_progress">
            {strings.filters.statusOptions.in_progress}
          </option>
          <option value="waiting">
            {strings.filters.statusOptions.waiting}
          </option>
          <option value="resolved">
            {strings.filters.statusOptions.resolved}
          </option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority-filter">{strings.filters.priorityLabel}</label>

        <select
          id="priority-filter"
          value={filters.priority}
          onChange={(event) =>
            onFilterChange(
              "priority",
              event.target.value as TicketFilters["priority"],
            )
          }
        >
          <option value="all">{strings.filters.allPriorities}</option>
          <option value="low">{strings.filters.priorityOptions.low}</option>
          <option value="medium">
            {strings.filters.priorityOptions.medium}
          </option>
          <option value="high">{strings.filters.priorityOptions.high}</option>
          <option value="urgent">
            {strings.filters.priorityOptions.urgent}
          </option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="category-filter">{strings.filters.categoryLabel}</label>

        <select
          id="category-filter"
          value={filters.category}
          onChange={(event) =>
            onFilterChange(
              "category",
              event.target.value as TicketFilters["category"],
            )
          }
        >
          <option value="all">{strings.filters.allCategories}</option>
          <option value="hardware">
            {strings.filters.categoryOptions.hardware}
          </option>
          <option value="software">
            {strings.filters.categoryOptions.software}
          </option>
          <option value="network">
            {strings.filters.categoryOptions.network}
          </option>
          <option value="access">
            {strings.filters.categoryOptions.access}
          </option>
        </select>
      </div>

      <button
        type="button"
        className="clear-filters-button"
        onClick={onClear}
        disabled={!hasActiveFilters}
      >
        {strings.filters.clear}
      </button>
    </section>
  );
}

export default FilterSearch;
