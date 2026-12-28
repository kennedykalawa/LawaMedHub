import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as supportController from './support.controller.js';

export const supportRouter = Router();

supportRouter.post('/', supportController.create);
supportRouter.get('/admin', requireAuth, supportController.list);
supportRouter.patch('/admin/:id/status', requireAuth, supportController.updateStatus);
