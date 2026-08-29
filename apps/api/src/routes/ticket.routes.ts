import { Router } from 'express';
import { getTickets, createTicket, updateTicketStatus } from '../controllers/ticket.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/rbac.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { CreateSupportTicketSchema, UserRole } from '@crm/shared';

const router = Router();

router.use(authenticateJwt);

router.get('/', getTickets);
router.post(
  '/',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.CUSTOMER_SUPPORT_AGENT, UserRole.SALES_REPRESENTATIVE),
  validateRequest(CreateSupportTicketSchema),
  createTicket
);
router.patch(
  '/:id/status',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.CUSTOMER_SUPPORT_AGENT),
  updateTicketStatus
);

export default router;
