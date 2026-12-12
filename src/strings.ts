export const strings = {
  dashboard: {
    title: "Help Desk Dashboard",
    subtitle: "Monitor and manage support tickets",
  },

  kpi: {
    sectionLabel: "Ticket statistics",
    open: "Open Tickets",
    urgent: "Urgent Tickets",
    overdue: "Overdue Tickets",
    resolved: "Resolved in Last 7 Days",
  },

  states: {
    loading: "Loading tickets...",
    error: "Failed to load tickets.",
    retry: "Retry",
    noTickets: "No tickets match your filters.",
    emptyTitle: "No tickets found",
  },

  filters: {
    sectionLabel: "Filter and search tickets",
    searchLabel: "Search",
    searchPlaceholder: "Search by title or ID...",
    statusLabel: "Status",
    priorityLabel: "Priority",
    categoryLabel: "Category",
    allStatuses: "All Statuses",
    allPriorities: "All Priorities",
    allCategories: "All Categories",
    clear: "Clear",
    statusOptions: {
      open: "Open",
      in_progress: "In Progress",
      waiting: "Waiting",
      resolved: "Resolved",
    },
    priorityOptions: {
      low: "Low",
      medium: "Medium",
      high: "High",
      urgent: "Urgent",
    },
    categoryOptions: {
      hardware: "Hardware",
      software: "Software",
      network: "Network",
      access: "Access",
    },
  },

  ticketTable: {
    columns: {
      id: "ID",
      title: "Title",
      requester: "Requester",
      assignee: "Assignee",
      status: "Status",
      priority: "Priority",
      dueDate: "Due Date",
    },

    sortBy: "Sort by",
    unassigned: "Unassigned",
    empty: "No tickets available.",
  },

  ticketDetails: {
    title: "Ticket Details",
    close: "Close",
    fields: {
      id: "Ticket ID",
      title: "Title",
      requester: "Requester",
      assignee: "Assignee",
      status: "Status",
      priority: "Priority",
      category: "Category",
      createdAt: "Created At",
      dueAt: "Due Date",
      resolvedAt: "Resolved At",
    },
    unassigned: "Unassigned",
    notResolved: "Not resolved",
  },
  statusBreakdown: {
  title: "Status Breakdown",
  tickets: "Tickets",
  statuses: {
    open: "Open",
    in_progress: "In Progress",
    waiting: "Waiting",
    resolved: "Resolved",
  },
}
};
