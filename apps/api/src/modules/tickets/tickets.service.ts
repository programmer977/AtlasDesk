import fastify,{FastifyReply,FastifyRequest} from "fastify";
import { getTicketRepository } from "./tickets.repository.js";

export async function getTicketService() {
    const result = await getTicketRepository();
    return result;
}