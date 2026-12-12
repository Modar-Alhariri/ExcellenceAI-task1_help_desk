
import { useEffect, useMemo, useState } from "react";

import type { Ticket } from "../types/tickets";

import { fetchTickets } from "../lib/fetchTickets";
import {
  defaultFilters,
  filterTickets,
  type TicketFilters,
} from "../lib/ticketFiltering";

import { getTicketStatusCounts } from "../lib/ticketStatus";

import { strings } from "../strings";

import FilterSearch from "../components/dashboard/filter&serch";
import KpiSection from "../components/dashboard/KpiSection";
import StatusBreakdown from "../components/dashboard/StatusBreakdown";
import TicketsTable from "../components/dashboard/TicketsTable";

import LoadingState from "../components/states/Loading";
import ErrorState from "../components/states/Erorr";

function DashboardPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const [filters, setFilters] = useState<TicketFilters>({
    ...defaultFilters,
  });

  // Apply filters to tickets
  const filteredTickets = useMemo(
    () => filterTickets(tickets, filters),
    [tickets, filters],
  );

  // Calculate ticket counts for each status using all tickets
  const statusCounts = useMemo(
    () => getTicketStatusCounts(tickets),
    [tickets],
  );

  // Initial data loading
  useEffect(() => {
    let cancelled = false;

    async function loadInitialTickets() {
      try {
        const data = await fetchTickets();

        if (!cancelled) {
          setTickets(data);
        }
      } catch {
        if (!cancelled) {
          setHasError(true);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadInitialTickets();

    return () => {
      cancelled = true;
    };
  }, []);

  // Retry after an error
  async function handleRetry() {
    setIsLoading(true);
    setHasError(false);

    try {
      const data = await fetchTickets();
      setTickets(data);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }

  // Update one filter without resetting the others
  function handleFilterChange<K extends keyof TicketFilters>(
    key: K,
    value: TicketFilters[K],
  ) {
    setFilters((current) => ({
      ...current,
      [key]: value,
    }));
  }

  // Reset all filters
  function handleClearFilters() {
    setFilters({ ...defaultFilters });
  }

  if (isLoading) {
    return <LoadingState />;
  }

  if (hasError) {
    return <ErrorState onRetry={handleRetry} />;
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <h1>{strings.dashboard.title}</h1>
        <p>{strings.dashboard.subtitle}</p>
      </header>

      <KpiSection tickets={filteredTickets} />

      <StatusBreakdown counts={statusCounts} />

      <FilterSearch
        filters={filters}
        onFilterChange={handleFilterChange}
        onClear={handleClearFilters}
      />

      <TicketsTable tickets={filteredTickets} />
    </main>
  );
}

export default DashboardPage;
