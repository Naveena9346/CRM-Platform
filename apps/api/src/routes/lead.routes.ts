import { Router } from 'express';
import {
  getLeads,
  createLead,
  updateLead,
  convertLeadToCustomer,
  deleteLead,
} from '../controllers/lead.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/rbac.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { CreateLeadSchema, UpdateLeadSchema, ConvertLeadSchema, UserRole } from '@crm/shared';

const router = Router();

router.use(authenticateJwt);

router.get('/', getLeads);
router.post(
  '/',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.SALES_REPRESENTATIVE, UserRole.MARKETING_MANAGER),
  validateRequest(CreateLeadSchema),
  createLead
);
router.put(
  '/:id',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.SALES_REPRESENTATIVE),
  validateRequest(UpdateLeadSchema),
  updateLead
);
router.post(
  '/:id/convert',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.SALES_REPRESENTATIVE),
  validateRequest(ConvertLeadSchema),
  convertLeadToCustomer
);
router.delete(
  '/:id',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER),
  deleteLead
);

export default router;
