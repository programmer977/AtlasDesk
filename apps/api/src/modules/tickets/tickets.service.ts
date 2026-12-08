import { getTicketRepository,postTicketRepository,patchTicketRepository } from "./tickets.repository.js";
import {Ticket} from "./tickets.types.js";
import { randomUUID } from "node:crypto";
import type {Params,Query} from "./tickets.controller.js"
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
  return postTicketRepository(ticket);
}
export async function patchTicketService(params:Params,query:Query){
  return patchTicketRepository(params,query);
};