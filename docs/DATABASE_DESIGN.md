# Database Design & Entity Relationship Guide

## Entity Model Map

- **User**: User accounts with argon2/bcrypt password hashes and role enums.
- **Company**: Corporate accounts, industry type, employee count, annual revenue.
- **Customer**: Client accounts with lifetime value (LTV) metrics and account owners.
- **Contact**: Individual contacts linked to customers/companies.
- **Lead**: Sales leads with lead scores (0-100), source attribution, and conversion tracking.
- **Deal**: Sales pipeline opportunities with stage probability weighting and expected close dates.
- **PipelineStage**: Configurable pipeline stages (Prospecting -> Closed Won).
- **Task**: Priority follow-up tasks linked to leads, customers, or deals.
- **SupportTicket**: Customer support tickets with SLA deadline timestamps.
- **Campaign**: Marketing campaign performance metrics (sent, opened, clicked, generated leads).
- **AuditLog**: Automated change tracking logs detailing performed actions.
