# AtlasDesk
AtlasDesk: Ticket and internal operations management platform.




## Technical Stack

### Main Stack

<p>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Fastify-000000?style=for-the-badge&logo=fastify&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/SQL-4479A1?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black" />
  <img src="https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white" />
  <img src="https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge" />
  <img src="https://img.shields.io/badge/React_Hook_Form-EC5990?style=for-the-badge&logo=reacthookform&logoColor=white" />
  <img src="https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" />
  <img src="https://img.shields.io/badge/BullMQ-CB3837?style=for-the-badge" />
  <img src="https://img.shields.io/badge/HTTP%2FHTTPS-005571?style=for-the-badge" />
  <img src="https://img.shields.io/badge/REST-02569B?style=for-the-badge" />
</p>

### Tests and Quality

<p>
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" />
  <img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" />
  <img src="https://img.shields.io/badge/OWASP-000000?style=for-the-badge&logo=owasp&logoColor=white" />
  <img src="https://img.shields.io/badge/Application_Security-8A2BE2?style=for-the-badge" />
</p>

### DevOps and Infrastructure

<p>
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
  <img src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" />
  <img src="https://img.shields.io/badge/Ubuntu-E95420?style=for-the-badge&logo=ubuntu&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker_Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" />
  <img src="https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white" />
  <img src="https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonaws&logoColor=white" />
  <img src="https://img.shields.io/badge/OpenTelemetry-000000?style=for-the-badge&logo=opentelemetry&logoColor=white" />
  <img src="https://img.shields.io/badge/Structured_Logging-555555?style=for-the-badge" />
</p>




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

## Database Schema

```mermaid
erDiagram
    USERS {
        UUID id PK
        TEXT name
        TEXT email UK
        TEXT password_hash
        TIMESTAMPTZ created_at
    }
    ORGANIZATIONS {
        UUID id PK
        TEXT name
    }
    ORGANIZATION_MEMBERS {
        UUID user_id PK, FK
        UUID organization_id PK, FK
        TEXT role
    }
    SESSIONS {
        UUID id PK
        UUID user_id FK
        TEXT token_hash UK
        TIMESTAMPTZ expires_at
        TIMESTAMPTZ revoked_at
        TIMESTAMPTZ created_at
    }
    DEPARTMENTS {
        UUID id PK
        UUID organization_id FK
        VARCHAR name
        VARCHAR code
        TEXT description
        BOOLEAN is_active
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
    TICKETS {
        UUID id PK
        UUID organization_id FK
        UUID department_id FK
        UUID requester_id FK
        UUID assignee_id FK
        VARCHAR title
        TEXT description
        TEXT status
        TEXT priority
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
        TIMESTAMPTZ archived_at
    }
    COMMENTS {
        UUID id PK
        UUID ticket_id FK
        UUID author_id FK
        TEXT content
        TIMESTAMPTZ created_at
    }
    TICKET_EVENTS {
        UUID id PK
        UUID ticket_id FK
        UUID actor_id FK
        TEXT event_type
        TIMESTAMPTZ created_at
    }

    USERS ||--o{ ORGANIZATION_MEMBERS : "has memberships"
    ORGANIZATIONS ||--o{ ORGANIZATION_MEMBERS : "has members"
    USERS ||--o{ SESSIONS : "owns"
    ORGANIZATIONS ||--o{ DEPARTMENTS : "contains"
    ORGANIZATIONS ||--o{ TICKETS : "owns"
    DEPARTMENTS o|--o{ TICKETS : "classifies"
    USERS ||--o{ TICKETS : "creates as requester"
    USERS o|--o{ TICKETS : "handles as assignee"
    TICKETS ||--o{ COMMENTS : "has"
    USERS ||--o{ COMMENTS : "writes"
    TICKETS ||--o{ TICKET_EVENTS : "generates"
    USERS ||--o{ TICKET_EVENTS : "performs"
```

