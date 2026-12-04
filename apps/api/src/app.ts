import Fastify from "fastify";
import {ZodTypeProvider,validatorCompiler, serializerCompiler } from "@fastify/type-provider-zod";
import {v4 as uuid} from "uuid";
import { createDepartmentSchema, ticketsParamsSchema, ticketsQuerySchema, ticketsResponseSchema } from "./modules/schemas.tickets.js";
const id:string=uuid();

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
    app.post("/departments", {
        schema:{
            body:createDepartmentSchema,
        }
        }, async(request,reply)=>{
            const{id,title,description}=request.body;
            return reply.code(201).send({id:id,title:title,description:description});
        }
    );
    app.get("/tickets/:id",{
        schema:{
            params:ticketsParamsSchema,
            Response:ticketsResponseSchema,
            }
        },async(request,reply)=>{
            const {id} = request.params;
            return reply.code(200).send({message:"ticket found"});
        }
    )
    return app;
}