import type { Ticket } from "../../types/tickets";

import {
  getOpenTicketsCount,
  getUrgentOpenTicketsCount,
  getOverdueTicketsCount,
  getResolvedLast7DaysCount,
} from "../../lib/ticketMetrics";

import { strings } from "../../strings";

import KpiCard from "./KpiCard";
import "./Kpi.css";

interface KpiSectionProps {
  tickets: Ticket[];
}

function KpiSection({ tickets }: KpiSectionProps) {
  const now = new Date();

  const openCount = getOpenTicketsCount(tickets);

  const urgentCount = getUrgentOpenTicketsCount(tickets);

  const overdueCount = getOverdueTicketsCount(tickets, now);

  const resolvedCount = getResolvedLast7DaysCount(tickets, now);

  return (
    <section className="kpi-section" aria-label={strings.kpi.sectionLabel}>
      <KpiCard title={strings.kpi.open} value={openCount} />

      <KpiCard title={strings.kpi.urgent} value={urgentCount} />

      <KpiCard title={strings.kpi.overdue} value={overdueCount} />

      <KpiCard title={strings.kpi.resolved} value={resolvedCount} />
    </section>
  );
}

export default KpiSection;
