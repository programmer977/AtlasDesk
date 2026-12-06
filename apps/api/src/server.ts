import { buildApp } from "./app.js";

async function start(){
    const app = buildApp();
    try{
        await (await app).listen({port:3001,host:"127.0.0.1"});
    }catch(error){
        (await app).log.error(error);
        process.exitCode=1;
    }
}
void start();