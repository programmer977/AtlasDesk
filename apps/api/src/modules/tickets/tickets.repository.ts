import { Ticket } from "./tickets.types.js";
import { ticketsRepository } from "./tickets.mapper.js";
import type { CreateTicketInput,Params,Query } from "./schemas.tickets.js";

export async function getTicketRepository(){
    const  ticketsArray:Ticket[] = ticketsRepository;
    return ticketsArray;
};
export async function postTicketRepository(ticket: Ticket): Promise<Ticket> {
    ticketsRepository.push(ticket); 
    return ticket;
};
export async function patchTicketRepository(params:Params,query:Query){
    return;
};
export async function putTicketRepository(body:CreateTicketInput,params:Params){
    return;
}
export async function getTicketByIdRepository(params:Params){
    return;
}
export async function deleteTicketRepository(params:Params){
    return;
}