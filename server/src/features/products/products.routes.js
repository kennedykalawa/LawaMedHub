import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as productsController from './products.controller.js';

export const productsRouter = Router();

productsRouter.get('/', productsController.list);
productsRouter.get('/admin/low-stock', requireAuth, productsController.lowStock);
productsRouter.get('/:slug', productsController.getBySlug);
productsRouter.post('/', requireAuth, productsController.create);
productsRouter.put('/:id', requireAuth, productsController.update);
productsRouter.delete('/:id', requireAuth, productsController.remove);
