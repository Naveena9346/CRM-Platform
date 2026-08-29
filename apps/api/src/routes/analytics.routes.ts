import { Router } from 'express';
import { getDashboardOverview, getSalesForecast } from '../controllers/analytics.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticateJwt);

router.get('/overview', getDashboardOverview);
router.get('/forecast', getSalesForecast);

export default router;
