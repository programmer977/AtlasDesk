# AtlasDesk
AtlasDesk: Ticket and internal operations management platform.

<p>
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white" alt="Fastify">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/TanStack%20Query-FF4154?style=for-the-badge&logo=react&logoColor=white" alt="TanStack Query">
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Drizzle%20ORM-000000?style=for-the-badge&logo=drizzle&logoColor=white" alt="Drizzle ORM">
  <img src="https://img.shields.io/badge/Zod-000000?style=for-the-badge&logo=zod&logoColor=3068B7" alt="Zod">
  <img src="https://img.shields.io/badge/Ubuntu-E95420?style=for-the-badge&logo=ubuntu&logoColor=white" alt="Ubuntu">
</p>   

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
