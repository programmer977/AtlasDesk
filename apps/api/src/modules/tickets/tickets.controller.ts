import { createTicketService, deleteTicketService, getTicketByIdService, getTicketService,patchTicketService, putTicketService } from "./tickets.service.js";
import {Ticket} from "./tickets.types.js";
import { FastifyRequest,FastifyReply } from "fastify";
import { CreateTicketInput,Params,Query } from "./schemas.tickets.js";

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
export async function putTicketController(request:FastifyRequest<{Body:CreateTicketInput,Params:Params}>,reply:FastifyReply){
    const result:Ticket|void = await putTicketService(request.body,request.params);
    return reply.code(200).send(result);
};
export async function getTicketByIdController(request:FastifyRequest<{Params:Params}>,reply:FastifyReply){
    const result:Ticket|void = await getTicketByIdService(request.params);
    return reply.code(200).send(result);
}
export async function deleteTicketController(request:FastifyRequest<{Params:Params}>,reply:FastifyReply){
    const result:Ticket|void = await deleteTicketService(request.params);
    return reply.code(204);
}

