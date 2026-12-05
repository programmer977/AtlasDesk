import { getTicketRepository } from "./tickets.repository.js";
import {Ticket,createTicketInput} from "./tickets.types.js";
import { randomUUID } from "node:crypto";
import {create} from "./tickets.repository.js";

export async function getTicketService() {
    const result = await getTicketRepository();
    return result;
}
export async function createTicketService(input:createTicketInput){
    const ticket: Ticket = {
    id: randomUUID(),
    ...input,
    status: "open",
    createdAt: new Date(),
  };
  return create(ticket);
}