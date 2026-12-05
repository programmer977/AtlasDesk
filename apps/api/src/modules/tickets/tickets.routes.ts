import Fastify from "fastify";
import {ZodTypeProvider,validatorCompiler, serializerCompiler } from "@fastify/type-provider-zod";
import {CreateTicketInput, createTicketSchema,ticketsParamsSchema,ticketsQuerySchema,ticketsResponseSchema } from "./schemas.tickets.js";
import { createTicketController, getAllTickets } from "./tickets.controller.js";

export const api = Fastify({logger:true}).withTypeProvider<ZodTypeProvider>();
api.setValidatorCompiler(validatorCompiler);
api.setSerializerCompiler(serializerCompiler);

api.get("/tickets",{
    schema:{
        response:ticketsResponseSchema.array()
        }
    }, async()=>{return});
api.post("/tickets",{
    schema:{
        body:createTicketSchema,
        response:ticketsResponseSchema
        }
    }, createTicketController);
api.patch("/tickets",{
    schema:{
        params:ticketsParamsSchema,
        querystring:ticketsQuerySchema,
        response:ticketsResponseSchema
        }
    }, async()=>{return}
);
api.put("/tickets",{
    schema:{
        params:ticketsParamsSchema,
        response:ticketsResponseSchema,
        body:createTicketSchema
        }
    }, async()=>{return}
);
api.delete("/tickets",{
    schema:{
        params:ticketsParamsSchema
        }
    }, async()=>{return}
);

