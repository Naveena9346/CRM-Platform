import { Router } from 'express';
import { getCampaigns, createCampaign } from '../controllers/campaign.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';
import { authorizeRoles } from '../middlewares/rbac.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { CreateCampaignSchema, UserRole } from '@crm/shared';

const router = Router();

router.use(authenticateJwt);

router.get('/', getCampaigns);
router.post(
  '/',
  authorizeRoles(UserRole.SUPER_ADMIN, UserRole.ADMIN, UserRole.MARKETING_MANAGER),
  validateRequest(CreateCampaignSchema),
  createCampaign
);

export default router;
