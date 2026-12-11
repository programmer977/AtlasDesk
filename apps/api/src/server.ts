import { buildApp } from "./app.js";
import { env } from "../src/shared/config/env.js";

async function start(){
    const app = buildApp();
    try{
        await (await app).listen({port:env.PORT,host:env.HOST});
    }catch(error){
        (await app).log.error(error);
        process.exitCode=1;
    }
}
void start();