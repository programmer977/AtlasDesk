
export interface Ticket {
  id: string;
  title: string;
  description: string;
  createdAt:Date;
  priority: "low" | "medium" | "high" | "critical";
  status: "open" | "in_progress" | "resolved" | "closed";
};

