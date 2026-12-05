import { ZodTypeProvider,validatorCompiler,serializerCompiler } from "@fastify/type-provider-zod";
import { createTicketSchema } from "./schemas.tickets.js";
import {api} from "./tickets.routes.js";
import Fastify, { FastifyReply, FastifyRequest } from "fastify";
import { getTicketService } from "./tickets.service.js";

export async function getAllTickets(reply:FastifyReply){
    const result = await getTicketService();
    return reply.code(200).send(result);
}

