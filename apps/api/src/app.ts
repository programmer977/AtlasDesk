import Fastify from "fastify";
import {project} from "./schemas.js";
import {ZodTypeProvider,validatorCompiler, serializerCompiler } from "@fastify/type-provider-zod";


export function buildApp(){
    const app = Fastify({logger:true}).withTypeProvider<ZodTypeProvider>();
    app.setValidatorCompiler(validatorCompiler);
    app.setSerializerCompiler(serializerCompiler);

    app.get("/health", async()=>{
        return {status:"ok"};
    })
    app.post("/project", {
        schema:{
            body:project
        }
    }, async(request,reply)=>{
    const {name} = request.body;
        return reply.code(201).send({message: `created ${name}`});
    })
    

    return app;
}