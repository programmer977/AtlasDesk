import { Ticket } from "./tickets.types.js";
import { ticketsRepository } from "./tickets.mapper.js";

export async function getTicketRepository(){
    const  ticketsArray:Ticket[] = ticketsRepository;
    return ticketsArray;
};
export async function create(ticket: Ticket): Promise<Ticket> {
    ticketsRepository.push(ticket); 
    return ticket;
};