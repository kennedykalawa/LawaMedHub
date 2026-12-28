import { Router } from 'express';
import { requireAuth, requireRole } from '../../shared/middleware/auth-guard.js';
import * as visitorsController from './visitors.controller.js';

export const visitorsRouter = Router();

visitorsRouter.post('/', visitorsController.track);
visitorsRouter.get('/', requireAuth, requireRole('admin'), visitorsController.list);
