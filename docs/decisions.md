## Choises and decisions
(29/11/2026)I chose the modeule "nodeNext" instead of "commomJS" , as it is the current standard and ensures future compatibility with the JavaScript and Node.js ecosystem.
(29/11/2026)I chose "exactOptionalPropertyTypes" as true for to avoid compilation errors and subtle bugs.
(29/11/2026) Will be a package.json into the directory api/. To manage better the Fastify and zod dependencies.

## FASTIFY (29/11/2026)
Fastify will be used instead of Express. Fastify was installed in api directory.

### Context
AtlasDesk need an efficient HTTP framework to process system needs, for Node, there are two main choices: Express or Fastify, I have experience with both. I opted for Fastify.

### Consequences
(✅)2x faster
(✅)Built-in logging
(❌)Minor quantity of tutorials



(29/11/2026) Fastify now use PORT 3001 , the default 3000 is already used in my environment.
(30/11/2026) Zod installed to backend validation data.
(06/12/2026) The architeture of API recourses will be : endpoint , controller , service and repository. 
USER --> ENDPOINT --> CONTROLLER --> SERVICE --> REPOSITORY --> POSTGRESQL
