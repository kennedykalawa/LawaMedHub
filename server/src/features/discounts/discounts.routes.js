import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as discountsController from './discounts.controller.js';

export const discountsRouter = Router();

discountsRouter.post('/validate', discountsController.validateCode);
discountsRouter.get('/', requireAuth, discountsController.list);
discountsRouter.post('/', requireAuth, discountsController.create);
discountsRouter.patch('/:id/active', requireAuth, discountsController.toggle);
discountsRouter.delete('/:id', requireAuth, discountsController.remove);
