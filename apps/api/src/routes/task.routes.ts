import { Router } from 'express';
import { getTasks, createTask, updateTaskStatus, getActivities } from '../controllers/task.controller';
import { authenticateJwt } from '../middlewares/auth.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { CreateTaskSchema } from '@crm/shared';

const router = Router();

router.use(authenticateJwt);

router.get('/', getTasks);
router.post('/', validateRequest(CreateTaskSchema), createTask);
router.patch('/:id/status', updateTaskStatus);
router.get('/activities', getActivities);

export default router;
