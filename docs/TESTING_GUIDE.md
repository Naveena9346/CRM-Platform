# Automated Testing Guide

The Enterprise CRM Platform contains 5 mandatory, production-grade automated test suites covering all major business modules:

1. **Authentication Suite (`apps/api/src/tests/auth.test.ts`)**: Tests user registration, password hashing verification, JWT token generation, invalid credential handling, and `/me` endpoint authorization.
2. **Customer Management Suite (`apps/api/src/tests/customer.test.ts`)**: Tests customer account creation, account owner linkage, and paginated customer searches.
3. **Lead Management Suite (`apps/api/src/tests/lead.test.ts`)**: Tests qualified lead creation, lead scoring, and the lead-to-customer conversion workflow.
4. **Sales Pipeline Suite (`apps/api/src/tests/pipeline.test.ts`)**: Tests deal creation in Prospecting stage and stage movement to Negotiation with win probability updates.
5. **RBAC Security Suite (`apps/api/src/tests/rbac.test.ts`)**: Tests role-based access control, ensuring Viewer role is denied write permissions (403 Forbidden) and Admin role is granted access to system audit logs.

## Execution Command
```bash
# Run all automated test suites
npm run test
```
