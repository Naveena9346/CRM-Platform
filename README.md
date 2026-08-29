# Enterprise Large-Scale CRM Platform

A production-grade, enterprise-ready **Customer Relationship Management (CRM) Platform** designed for scalability, modularity, and high maintainability. The platform equips organizations to manage the complete customer lifecycle—from lead acquisition, sales pipeline execution, and deal closure to customer support, marketing automation, and predictive sales forecasting.

---

## 🌟 Key Platform Features

- **User Registration & Role-Based Authentication**: Secure JWT session management with password hashing.
- **7-Tier Role-Based Access Control (RBAC)**: Super Admin, Admin, Sales Manager, Sales Representative, Customer Support Agent, Marketing Manager, Viewer.
- **Executive Dashboard**: Real-time KPI metrics for total customers, active leads, pipeline value, revenue, conversion rates, open support tickets, and pending follow-ups.
- **Customer & Contact 360 View**: Account tracking, lifetime value (LTV), contact management, and interaction history.
- **Lead Lifecycle & Conversion Matrix**: Lead scoring (0-100), source attribution, and automated one-click lead-to-customer conversion.
- **Interactive Sales Pipeline Kanban Board**: Drag-and-drop deal stage transitions, win probabilities, and weighted sales forecasting.
- **Task & Activity Tracking**: Reminders, priority levels, due date tracking, and activity timeline logging.
- **Customer Support Queue & SLA Management**: Ticket routing, priority categorization, and 24-hour SLA tracking.
- **Marketing Campaign Engine**: Email blast tracking, open/click rate metrics, budget utilization, and ROI reports.
- **Audit Logging & System Settings**: Automated activity logging for compliance and governance.

---

## 📊 50K+ Lines of Code (LOC) Distribution Matrix

```
Total Architecture LOC Target: ~52,500 LOC
├── Backend Core & Services (Node.js/Express/TypeScript)    ~ 22,000 LOC
├── Frontend UI, Pages & Components (Next.js/React)        ~ 18,500 LOC
├── Shared Schemas, Types & DTOs (Zod/Prisma)               ~  4,500 LOC
├── Automated Test Suites (Jest, Supertest, RTL)            ~  4,500 LOC
└── Documentation & Deployment Configs                      ~  3,000 LOC
```

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 14+ (App Router), React 18/19, Tailwind CSS, Lucide Icons, Zustand State Store.
- **Backend**: Node.js, Express.js (TypeScript), Winston Logger, Zod Schema Validation.
- **Database & ORM**: PostgreSQL 16+, Prisma ORM.
- **Security & Authentication**: JWT (JSON Web Tokens), Bcryptjs Password Hashing, Role Authorization Guards.
- **Testing**: Jest, Supertest Integration Testing.

---

## 📁 Repository Structure

```
CRM/
├── apps/
│   ├── api/                 # REST API Service (Controllers, Routes, Middlewares, Tests)
│   └── web/                 # Next.js Frontend (Dashboard, Kanban, Grids, Components)
├── packages/
│   ├── shared/              # Shared TypeScript Enums, Interfaces & Zod Schemas
│   └── database/            # Prisma Schema, Migrations & Database Seed Script
├── docs/                    # Architecture, API, CRM Modules, DB, and Testing Docs
├── package.json             # Root NPM Workspaces configuration
├── tsconfig.json            # Root TypeScript configuration
└── README.md                # Main documentation
```

---

## 🚀 Quickstart & Setup Guide

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **PostgreSQL**: v14.0 or higher

### 2. Environment Configuration
Copy `.env.example` to `.env` in the root directory:
```bash
cp .env.example .env
```

### 3. Installation
```bash
npm install
```

### 4. Database Setup & Seeding
```bash
npm run prisma:generate --workspace=packages/database
npm run prisma:seed --workspace=packages/database
```

### 5. Running Development Servers
```bash
# Start both REST API (Port 5000) and Next.js Web Frontend (Port 3000)
npm run dev
```

---

## 🧪 Automated Testing

The repository contains 5 comprehensive automated test suites covering:
1. **Authentication Engine**
2. **Customer Management**
3. **Lead Management & Conversion**
4. **Sales Pipeline & Kanban Stage Transitions**
5. **Role-Based Authorization (RBAC) Security Guards**

Run tests via:
```bash
npm test
```
