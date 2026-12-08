import { createTicketService, getTicketService } from "./tickets.service.js";
import {Ticket } from "./tickets.types.js";
import { FastifyRequest,FastifyReply } from "fastify";
import { CreateTicketInput } from "./schemas.tickets.js";

export async function getAllTickets(){
    const result:Ticket[] = await getTicketService();
    return result;
}
export async function createTicketController(request: FastifyRequest<{ Body:CreateTicketInput }>,reply: FastifyReply){
    const ticket = await createTicketService(request.body);
    return reply.code(201).send(ticket);
};

