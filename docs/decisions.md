## Choises and decisions
(29/11/2026)I chose the modeule "nodeNext" instead of "commomJS" , as it is the current standard and ensures future compatibility with the JavaScript and Node.js ecosystem.
(29/11/2026)I chose "exactOptionalPropertyTypes" as true for to avoid compilation errors and subtle bugs.
(29/11/2026) Will be a package.json into the directory api/. To manage better the Fastify and zod dependencies.
(29/11/2026) Fastify will be used instead of Express. Fastify was installed in api directory.
(29/11/2026) Fastify now use PORT 3001 , the default 3000 is already used in my environment.
(30/11/2026) Zod installed to backend validation data.
(06/12/2026) The architeture of API recourses will be : endpoint , controller , service and repository. 
USER --> ENDPOINT --> CONTROLLER --> SERVICE --> REPOSITORY --> POSTGRESQL
