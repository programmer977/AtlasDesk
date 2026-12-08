import { createTicketService, getTicketService,patchTicketService } from "./tickets.service.js";
import { z } from 'zod';
import {Ticket } from "./tickets.types.js";
import { FastifyRequest,FastifyReply } from "fastify";
import { CreateTicketInput,ticketsParamsSchema,ticketsQuerySchema } from "./schemas.tickets.js";

export type Params = z.infer<typeof ticketsParamsSchema>;
export type Query = z.infer<typeof ticketsQuerySchema>;

export async function getAllTickets(request:FastifyRequest,reply:FastifyReply){
    const result:Ticket[] = await getTicketService();
    return reply.code(200).send(result);
};
export async function createTicketController(request: FastifyRequest<{ Body:CreateTicketInput }>,reply: FastifyReply){
    const ticket = await createTicketService(request.body);
    return reply.code(201).send(ticket);
};
export async function patchTicketController(request:FastifyRequest<{Params:Params,Querystring:Query}>,reply:FastifyReply){
    const result:Ticket|void = await patchTicketService(request.params,request.query);
    return reply.code(200).send(result);
};

