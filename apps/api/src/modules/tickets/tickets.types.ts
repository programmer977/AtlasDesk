
export interface Ticket {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high" | "critical";
  createdAt:Date;
  status: "open" | "in_progress" | "resolved" | "closed";
}   

