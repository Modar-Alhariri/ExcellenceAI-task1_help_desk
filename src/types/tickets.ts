export type TicketStatus = 'open' | 'in_progress' | 'waiting' | 'resolved';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';
export interface Ticket {
id: string;              
// e.g. "T-1042"
title: string;
requester: string;
assignee: string | null; // null = unassigned
status: TicketStatus;
priority: TicketPriority;
category: 'hardware' | 'software' | 'network' | 'access';
createdAt: string;       
// ISO 8601
dueAt: string;           
// ISO 8601
resolvedAt: string | null;
}