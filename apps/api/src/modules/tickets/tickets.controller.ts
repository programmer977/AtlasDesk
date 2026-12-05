import { createTicketService, getTicketService } from "./tickets.service.js";
import { createTicketInput,Ticket } from "./tickets.types.js";

export async function getAllTickets(){
    const result = await getTicketService();
    return;
}
export async function createTicketController(){
    const result = await createTicketService;
    return;
}

