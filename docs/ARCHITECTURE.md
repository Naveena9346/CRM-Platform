# Enterprise CRM Platform — Architecture Documentation

## System Architectural Design

The Enterprise CRM Platform follows a modular, decoupled full-stack monorepo architecture engineered for high throughput, type safety, security, and horizontal scalability.

```
                          ┌────────────────────────┐
                          │   Next.js 14 Frontend  │
                          │   App Router + Zustand │
                          └───────────┬────────────┘
                                      │ REST API (HTTPS/JSON)
                                      ▼
                          ┌────────────────────────┐
                          │ Node.js / Express API  │
                          │ Layered Domain Pattern │
                          └───────────┬────────────┘
                                      │
                 ┌────────────────────┼────────────────────┐
                 ▼                    ▼                    ▼
        ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
        │  PostgreSQL 16+ │  │   Prisma ORM    │  │ Security & RBAC │
        │   Relational DB │  │ Strongly Typed  │  │ Middleware      │
        └─────────────────┘  └─────────────────┘  └─────────────────┘
```

## Key Architectural Layers

1. **Presentation Layer (`apps/web`)**: Next.js 14+ App Router with Tailwind CSS, Shadcn UI components, and Zustand state management.
2. **API & Business Logic Layer (`apps/api`)**: Node.js & Express REST API using controller-service-repository pattern, validated via Zod schema guards.
3. **Database Layer (`packages/database`)**: PostgreSQL database managed via Prisma ORM with strict entity-relationship constraints and indexing.
4. **Shared Domain Layer (`packages/shared`)**: Shared TypeScript DTOs, interfaces, and enums compiled across both frontend and backend packages.
