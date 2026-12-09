import Fastify from "fastify";
import {ZodTypeProvider,validatorCompiler, serializerCompiler } from "@fastify/type-provider-zod";
import { ticketsRoutes } from "./modules/tickets/tickets.routes.js";
import {AppError} from "../src/shared/errors/app-error.js"


export async function buildApp(){
    const app = Fastify({logger:true}).withTypeProvider<ZodTypeProvider>();
    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);

    app.get("/health", async()=>{return {status:"ok"};});
    app.get("/api", async()=>{return {name:"AtlasDesk",version:"0.2.0"};});
    await app.register(ticketsRoutes,{prefix:"/api/v1"});

    app.setErrorHandler((error, request, reply) => {
    if (error instanceof AppError) {
        return reply.code(error.statusCode).send({code: error.code,message: error.message});
    }
    });

    return app;
}