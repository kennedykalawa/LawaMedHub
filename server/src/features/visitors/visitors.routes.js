import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as visitorsController from './visitors.controller.js';

export const visitorsRouter = Router();

visitorsRouter.post('/', visitorsController.track);
visitorsRouter.get('/', requireAuth, visitorsController.list);
