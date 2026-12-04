import Fastify from "fastify";
import {project} from "./schemas.js";
import {ZodTypeProvider,validatorCompiler, serializerCompiler } from "@fastify/type-provider-zod";
import {v4 as uuid} from "uuid";
const id:string=uuid();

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
    });
    app.get("/api", async()=>{
        return {name:"AtlasDesk",version:"0.2.0"};
    });
    app.get<{ Params: { id: string } }>(
    "/tickets/:id",
    async (request) => {
        return { id: request.params.id };
    }
    );
    app.get<{ Querystring: { term?: string } }>("/tickets",
    async (request) => {return { filter: request.query.term??null };}
    );
    app.post<{ Body: { message : string}}>("/echo",
        async(request,reply)=>{return reply.code(201).send(request.body.message); }
    );
    app.post<{ Body: {name:string}}>("/company",
        async(request,reply)=>{return reply.code(201).send({id:id,name:request.body.name}) }
    );
    return app;
}