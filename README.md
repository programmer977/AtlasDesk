# AtlasDesk
AtlasDesk: Ticket and internal operations management platform.



## Technical Stack

### Main Stack

| Categoria | Tecnologia | Prioridade |
|---|---|---|
| Linguagem | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) | Essencial |
| Runtime | ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) | Essencial |
| Comunicação | ![HTTP/HTTPS](https://img.shields.io/badge/HTTP%2FHTTPS-005571?style=for-the-badge) ![REST](https://img.shields.io/badge/REST-02569B?style=for-the-badge) | Essencial |
| Backend | ![Fastify](https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white) | Essencial |
| Frontend | ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) | Essencial |
| Ferramenta frontend | ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) | Essencial |
| Banco de dados | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white) | Essencial |
| Consultas | ![SQL](https://img.shields.io/badge/SQL-4479A1?style=for-the-badge) | Essencial |
| ORM / Query Builder | ![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black) | Importante |
| Validação | ![Zod](https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white) | Essencial |
| Estilização | ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white) | Importante |
| Componentes | ![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white) | Importante |
| Cache e dados remotos | ![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge) | Importante |
| Formulários | ![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white) | Importante |
| Cache e filas | ![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white) ![BullMQ](https://img.shields.io/badge/BullMQ-CB3837?style=for-the-badge) | Avançado |

### Tests and Quality

| Categoria | Tecnologia | Prioridade |
|---|---|---|
| Testes | ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white) ![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white) | Essencial |
| Segurança | ![OWASP](https://img.shields.io/badge/OWASP-000000?style=for-the-badge&logo=owasp&logoColor=white) ![AppSec](https://img.shields.io/badge/Application_Security-8A2BE2?style=for-the-badge) | Essencial |

### DevOps and Infrastructure

| Categoria | Tecnologia | Prioridade |
|---|---|---|
| Controle de versão | ![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white) | Essencial |
| Sistema operacional | ![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black) ![Ubuntu](https://img.shields.io/badge/Ubuntu-E95420?style=for-the-badge&logo=ubuntu&logoColor=white) | Essencial |
| Containers | ![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white) ![Docker Compose](https://img.shields.io/badge/Docker_Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white) | Essencial |
| CI/CD | ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white) | Essencial |
| Proxy reverso | ![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white) | Importante |
| Observabilidade | ![Structured Logging](https://img.shields.io/badge/Structured_Logging-555555?style=for-the-badge) ![OpenTelemetry](https://img.shields.io/badge/OpenTelemetry-000000?style=for-the-badge&logo=opentelemetry&logoColor=white) | Avançado |
| Cloud | ![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white) | Importante |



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

## functional requirements of the system
| Module | Features |
|---|---|
| Users | Registration, login, logout and profile management |
| Organizations | Companies with isolated users and data |
| Authorization | Administrator, Attendant and Requester Profiles |
| Calls | Creation, editing, attribution, closing and comments|
| Priorities | Low, medium, high and critical |
| States | Open, ongoing, resolved and closed |
| Search | Search, sorting, filters and pagination |
| Dashboard | Indicators, charts and reports |
| Notifications | Relevant update notices |
| Audit | History of important changes |
| Files | Attachments with access restrictions |   

## non-functional system requirements
| Module | Features |
|---|---|
| Security | Access control, session protection and validation |
| Comments | Conversations linked to calls |
| speed | quick responses to requests
| Infrastructure | Containers, HTTPS, CI/CD and persistent banking |
| Monitoring | Structured logs, metrics and fault diagnosis |