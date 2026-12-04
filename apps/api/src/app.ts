import Fastify from "fastify";
import {ZodTypeProvider,validatorCompiler, serializerCompiler } from "@fastify/type-provider-zod";

export function buildApp(){
    const app = Fastify({logger:true}).withTypeProvider<ZodTypeProvider>();
    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);

    app.get("/health", async()=>{
        return {status:"ok"};
    })
    app.get("/api", async()=>{
        return {name:"AtlasDesk",version:"0.2.0"};
    });
    return app;
}