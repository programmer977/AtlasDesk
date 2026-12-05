type TicketStatus =| "open"| "in_progress"| "resolved"| "closed";

type TicketPriority =| "low"| "medium"| "high"| "critical";

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: Date;
}
export interface createTicketInput {
    title:string,
    description:string,
    priority:TicketPriority
}
