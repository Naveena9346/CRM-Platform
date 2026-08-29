import { Router } from 'express';
import { registerUser, loginUser, getAuthenticatedUser, listAllUsers } from '../controllers/auth.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/rbac.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { LoginSchema, RegisterUserSchema, UserRole } from '@crm/shared';

const router = Router();

router.post('/register', validateRequest(RegisterUserSchema), registerUser);
router.post('/login', validateRequest(LoginSchema), loginUser);
router.get('/me', authenticateJwt, getAuthenticatedUser);
router.get('/users', authenticateJwt, authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER), listAllUsers);

export default router;
