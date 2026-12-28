import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as categoriesController from './categories.controller.js';

export const categoriesRouter = Router();

categoriesRouter.get('/', categoriesController.list);
categoriesRouter.post('/', requireAuth, categoriesController.create);
categoriesRouter.delete('/:id', requireAuth, categoriesController.remove);
