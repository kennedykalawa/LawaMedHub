import { Router } from 'express';
import * as ordersController from './orders.controller.js';

export const ordersRouter = Router();

ordersRouter.post('/', ordersController.create);
ordersRouter.get('/track/:orderNumber', ordersController.track);
ordersRouter.post('/:orderNumber/receive', ordersController.receive);
