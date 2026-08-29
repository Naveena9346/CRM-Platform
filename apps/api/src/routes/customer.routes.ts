import { Router } from 'express';
import {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  createContact,
  listContacts,
} from '../controllers/customer.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/rbac.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { CreateCustomerSchema, UpdateCustomerSchema, CreateContactSchema, UserRole } from '@crm/shared';

const router = Router();

router.use(authenticateJwt);

router.get('/', getCustomers);
router.get('/contacts', listContacts);
router.post('/contacts', validateRequest(CreateContactSchema), createContact);
router.get('/:id', getCustomerById);
router.post(
  '/',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.SALES_REPRESENTATIVE),
  validateRequest(CreateCustomerSchema),
  createCustomer
);
router.put(
  '/:id',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.SALES_REPRESENTATIVE),
  validateRequest(UpdateCustomerSchema),
  updateCustomer
);
router.delete(
  '/:id',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN),
  deleteCustomer
);

export default router;
