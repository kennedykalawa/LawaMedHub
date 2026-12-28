import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as reviewsController from './reviews.controller.js';

export const reviewsRouter = Router();

reviewsRouter.get('/product/:productId', reviewsController.listForProduct);
reviewsRouter.post('/', reviewsController.create);
reviewsRouter.get('/admin', requireAuth, reviewsController.listAdmin);
reviewsRouter.patch('/:id/visibility', requireAuth, reviewsController.moderate);
