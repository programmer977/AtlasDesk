# AtlasDesk
AtlasDesk: Ticket and internal operations management platform.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Zod](https://img.shields.io/badge/Zod-000000?style=for-the-badge&logo=zod&logoColor=3068B7)
![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white)   

## Product Evolution
### 1. Ticket Management
Creation, viewing, updating, priorities, and comments.
### 2. User and Organization Management
Authentication, authorization, and data isolation.
### 3. Incident and Vulnerability Management
Recording incidents, identified vulnerabilities, and tracking fixes.
### 4. Professional Infrastructure
Containers, test automation, code analysis, and deployment pipelines.
### 5. Security and Observability
Auditing, monitoring, operation tracking, and diagnostics.

## Choises and decisions
(29/11/2026)I chose the modeule "nodeNext" instead of "commomJS" , as it is the current standard and ensures future compatibility with the JavaScript and Node.js ecosystem.
(29/11/2026)I chose "exactOptionalPropertyTypes" as true for to avoid compilation errors and subtle bugs.
(29/11/2026) Will be a package.json into the directory api/. To manage better the Fastify and zod dependencies.
(29/11/2026) Fastify will be used instead of Express. Fastify was installed in api directory.
(29/11/2026) Fastify now use PORT 3001 , the default 3000 is already used in my environment.
(30/11/2026) Zod installed to backend validation data.
