import { FastifyInstance } from "fastify";
import {ZodTypeProvider} from "@fastify/type-provider-zod";
import {createTicketSchema,ticketsParamsSchema,ticketsQuerySchema,ticketsResponseSchema } from "./schemas.tickets.js";
import { createTicketController, getAllTickets, getTicketByIdController, patchTicketController, putTicketController } from "./tickets.controller.js";

export async function ticketsRoutes(fastify:FastifyInstance){
    const api = fastify.withTypeProvider<ZodTypeProvider>();

    api.get("/tickets",{
    schema:{
        tags:["Tickets"],
        summary:"Get all Tickets",
        description:"Endpoint to get all Tickets",
        response:{200:ticketsResponseSchema.array()}
        }
    }, getAllTickets);
    api.post("/tickets",{
        schema:{
            tags:["Tickets"],
            summary:"Create a new Ticket",
            description:"Endpoint to create a new Ticket",
            body:createTicketSchema,
            response:{
                201:ticketsResponseSchema
            }
            }
        }, createTicketController);
    api.patch("/tickets/:id",{
        schema:{
            tags:["Tickets"],
            summary:"Patch a Ticket",
            description:"Endpoint to patch a Ticket",
            params:ticketsParamsSchema,
            querystring:ticketsQuerySchema,
            response:{200:ticketsResponseSchema}
            }
        }, patchTicketController);
    api.put("/tickets/:id",{
        schema:{
            tags:["Tickets"],
            summary:"Put a Ticket",
            description:"Endpoint to put a Ticket",
            params:ticketsParamsSchema,
            response:{200:ticketsResponseSchema},
            body:createTicketSchema
            }
        }, putTicketController);
    api.get("/tickets/:id",{
        schema:{
            tags:["Tickets"],
            summary:"Get a Ticket by id",
            description:"Endpoint to get a Ticket by id",
            response:{200:ticketsResponseSchema}
            }
        }, getTicketByIdController);
    api.delete("/tickets/:id",{
        schema:{
            tags:["Tickets"],
            summary:"Delete a Ticket",
            description:"Endpoint to delete a Ticket",
            params:ticketsParamsSchema,
            response:{204:ticketsResponseSchema}
            }
        }, async()=>{return}
    );
}


