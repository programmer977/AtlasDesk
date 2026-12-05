import { createTicketService, getTicketService } from "./tickets.service.js";
import { createTicketInput,Ticket } from "./tickets.types.js";
import { FastifyRequest,FastifyReply } from "fastify";
import { CreateTicketInput } from "./schemas.tickets.js";

export async function getAllTickets(){
    const result = await getTicketService();
    return;
}
export async function createTicketController(request: FastifyRequest<{ Body:createTicketInput }>,reply: FastifyReply){
    const ticket = await createTicketService(request.body);
    return reply.code(201).send(ticket);
}

