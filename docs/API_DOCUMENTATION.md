# REST API Endpoints Specification

## Authentication
- `POST /api/v1/auth/register`: Register new user
- `POST /api/v1/auth/login`: Authenticate and obtain JWT
- `GET /api/v1/auth/me`: Fetch logged-in user profile
- `GET /api/v1/auth/users`: List users (Admin/SuperAdmin)

## Customers & Contacts
- `GET /api/v1/customers`: List customers (Paginated, Search)
- `POST /api/v1/customers`: Create customer
- `GET /api/v1/customers/:id`: Get customer 360 profile
- `PUT /api/v1/customers/:id`: Update customer details
- `DELETE /api/v1/customers/:id`: Delete customer account

## Leads
- `GET /api/v1/leads`: List leads
- `POST /api/v1/leads`: Create lead
- `POST /api/v1/leads/:id/convert`: Convert lead to customer & contact

## Sales Pipeline & Deals
- `GET /api/v1/deals`: List deals
- `GET /api/v1/deals/kanban`: Get pipeline Kanban view by stage
- `POST /api/v1/deals`: Create deal
- `PATCH /api/v1/deals/:id/stage`: Update deal stage & probability

## Tasks & Support Tickets
- `GET /api/v1/tasks`: List pending tasks
- `POST /api/v1/tasks`: Create task
- `GET /api/v1/tickets`: List support tickets
- `POST /api/v1/tickets`: Create ticket with SLA deadline

## Analytics & Audit
- `GET /api/v1/analytics/overview`: Dashboard KPI summary
- `GET /api/v1/analytics/forecast`: Sales forecasting by stage
- `GET /api/v1/audit/logs`: System audit trail logs
