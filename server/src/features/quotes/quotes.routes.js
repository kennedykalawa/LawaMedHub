import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as quotesController from './quotes.controller.js';

export const quotesRouter = Router();

quotesRouter.post('/', quotesController.create);
quotesRouter.get('/admin', requireAuth, quotesController.list);
quotesRouter.patch('/admin/:id/status', requireAuth, quotesController.updateStatus);
