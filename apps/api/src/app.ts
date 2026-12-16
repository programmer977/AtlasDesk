import Fastify, { FastifyError } from "fastify";
import {ZodTypeProvider,validatorCompiler, serializerCompiler } from "@fastify/type-provider-zod";
import { ticketsRoutes } from "./modules/tickets/tickets.routes.js";
import {AppError} from "../src/shared/errors/app-error.js"
import { fastifySwagger } from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import {jsonSchemaTransform,jsonSchemaTransformObject } from "@fastify/type-provider-zod";

export async function buildApp(){
    const app = Fastify({logger:true}).withTypeProvider<ZodTypeProvider>();
    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);

    app.get("/health", async()=>{return {status:"ok"};});
    app.get("/api", async()=>{return {name:"AtlasDesk",version:"0.2.0"};});

    app.setErrorHandler((error:FastifyError, request, reply) => {
     if (error.validation) {
        return reply.code(400).send({code: "VALIDATION_ERROR",message: "Invalid Data"});
        };
    if (error instanceof AppError) {
        return reply.code(error.statusCode).send({code: error.code,message: error.message});
        };
        request.log.error({ err: error }, "Unexpected fail");
        return reply.code(500).send({code: "INTERNAL_ERROR",message: "Internal error in server"});
    });

    app.setNotFoundHandler((_request, reply) => {
    return reply.code(404).send({code: "ROUTE_NOT_FOUND",message: "Route not found"});
    });

    await app.register(fastifySwagger,{
        openapi:{
            info:{
                title:"AtlasDesk API",
                version:"0.2.0",
                description:"API for AtlasDesk app",
                },
                tags:[{name:"Tickets",description:"Ticket system to companies"},
                    {name:"Comments",description:"Comments system to tickets"}
                ]
            },transform:jsonSchemaTransform,transformObject: jsonSchemaTransformObject
        });
    await app.register(swaggerUI,{routePrefix:"/docs"});

    await app.register(ticketsRoutes,{prefix:"/api/v1"});

    return app;
}
