import { FastifyInstance } from "fastify";
import {ZodTypeProvider} from "@fastify/type-provider-zod";
import {createTicketSchema,ticketsParamsSchema,ticketsQuerySchema,ticketsResponseSchema } from "./schemas.tickets.js";
import { createTicketController, getAllTickets, getTicketByIdController, patchTicketController, putTicketController } from "./tickets.controller.js";

export async function ticketsRoutes(fastify:FastifyInstance){
    const api = fastify.withTypeProvider<ZodTypeProvider>();

    api.get("/tickets",{
    schema:{
        response:{200:ticketsResponseSchema.array()}
        }
    }, getAllTickets);
    api.post("/tickets",{
        schema:{
            body:createTicketSchema,
            response:{
                201:ticketsResponseSchema
            }
            }
        }, createTicketController);
    api.patch("/tickets/:id",{
        schema:{
            params:ticketsParamsSchema,
            querystring:ticketsQuerySchema,
            response:{200:ticketsResponseSchema}
            }
        }, patchTicketController);
    api.put("/tickets/:id",{
        schema:{
            params:ticketsParamsSchema,
            response:{200:ticketsResponseSchema},
            body:createTicketSchema
            }
        }, putTicketController);
    api.get("/tickets/:id",{
        schema:{
            response:{200:ticketsResponseSchema}
            }
        }, getTicketByIdController);
    api.delete("/tickets/:id",{
        schema:{
            params:ticketsParamsSchema,
            response:{204:ticketsResponseSchema}
            }
        }, async()=>{return}
    );
}


