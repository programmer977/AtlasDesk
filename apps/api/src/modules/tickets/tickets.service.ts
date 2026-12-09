import { getTicketRepository,postTicketRepository,patchTicketRepository, putTicketRepository, getTicketByIdRepository, deleteTicketRepository } from "./tickets.repository.js";
import {Ticket} from "./tickets.types.js";
import { randomUUID } from "node:crypto";
import { CreateTicketInput,Params,Query } from "./schemas.tickets.js";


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
    };
  return postTicketRepository(ticket);
}
export async function patchTicketService(params:Params,query:Query){
  return patchTicketRepository(params,query);
};
export async function putTicketService(body:CreateTicketInput,params:Params){
  return putTicketRepository(body,params);
};
export async function getTicketByIdService(params:Params){
  return getTicketByIdRepository(params);
};
export async function deleteTicketService(params:Params){
  return deleteTicketRepository(params);
}