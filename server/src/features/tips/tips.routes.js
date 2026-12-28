import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as tipsController from './tips.controller.js';

export const tipsRouter = Router();

tipsRouter.get('/', tipsController.listPublic);
tipsRouter.get('/admin', requireAuth, tipsController.listAdmin);
tipsRouter.post('/admin', requireAuth, tipsController.create);
tipsRouter.delete('/admin/:id', requireAuth, tipsController.remove);
