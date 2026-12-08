import { getTicketRepository } from "./tickets.repository.js";
import {Ticket} from "./tickets.types.js";
import { randomUUID } from "node:crypto";
import {create} from "./tickets.repository.js";
import { CreateTicketInput } from "./schemas.tickets.js";


export async function getTicketService() {
    const result:Ticket[] = await getTicketRepository();
    return result;
}
export async function createTicketService(input:CreateTicketInput):Promise<Ticket>{
    const ticket: Ticket = {
      id: randomUUID(),
      ...input,
      status: "open",
      createdAt: new Date(),
      priority: "low"
    };
  return create(ticket);
}