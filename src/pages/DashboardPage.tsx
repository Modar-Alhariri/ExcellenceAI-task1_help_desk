import { useEffect, useState } from "react";

import type { Ticket } from "../types/tickets";
import { fetchTickets } from "../lib/fetchTickets";
import { strings } from "../strings";

import KpiSection from "../components/dashboard/KpiSection";
import LoadingState from "../components/states/Loading";
import ErrorState from "../components/states/Erorr";
import TicketsTable from "../components/dashboard/TicketsTable";

function DashboardPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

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

      <KpiSection tickets={tickets} />
      <TicketsTable tickets={tickets}/>

    </main>
  );
}

export default DashboardPage;
