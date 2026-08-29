import { Router } from 'express';
import { getAuditLogs, getSystemSettings } from '../controllers/audit.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/rbac.middleware';
import { UserRole } from '@crm/shared';

const router = Router();

router.use(authenticateJwt);

router.get('/logs', authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.VIEWER), getAuditLogs);
router.get('/settings', authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN), getSystemSettings);

export default router;
