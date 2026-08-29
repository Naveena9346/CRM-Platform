import { Router } from 'express';
import {
  getDeals,
  getPipelineKanban,
  createDeal,
  updateDealStage,
  deleteDeal,
} from '../controllers/deal.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/rbac.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { CreateDealSchema, ChangeDealStageSchema, UserRole } from '@crm/shared';

const router = Router();

router.use(authenticateJwt);

router.get('/', getDeals);
router.get('/kanban', getPipelineKanban);
router.post(
  '/',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.SALES_REPRESENTATIVE),
  validateRequest(CreateDealSchema),
  createDeal
);
router.patch(
  '/:id/stage',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER, UserRole.SALES_REPRESENTATIVE),
  validateRequest(ChangeDealStageSchema),
  updateDealStage
);
router.delete(
  '/:id',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.SALES_MANAGER),
  deleteDeal
);

export default router;
