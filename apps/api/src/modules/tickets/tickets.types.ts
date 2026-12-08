
export interface Ticket {
  id: string;
  title: string;
  description: string;
  ticketPriority: "low" | "medium" | "high" | "critical";
  ticketStatus: "open" | "in_progress" | "resolved" | "closed";
}   

