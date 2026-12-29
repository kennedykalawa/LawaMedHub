import { Router } from 'express';
import { requireAuth, requireRole } from '../../shared/middleware/auth-guard.js';
import * as adminController from './orders.admin.controller.js';
import * as ordersController from './orders.controller.js';
import * as invoiceController from './orders.invoice.controller.js';
import * as reportController from './orders.report.controller.js';

export const ordersRouter = Router();

ordersRouter.get('/admin', requireAuth, adminController.listAdmin);
ordersRouter.get('/admin/sales-report', requireAuth, requireRole('admin'), reportController.getSalesReport);
ordersRouter.get('/admin/sales-report/csv', requireAuth, requireRole('admin'), reportController.downloadSalesCsv);
ordersRouter.get('/admin/:id', requireAuth, adminController.getAdminDetails);
ordersRouter.post('/admin/:id/invoice', requireAuth, invoiceController.generateInvoicePayload);
ordersRouter.patch('/admin/:id/status', requireAuth, adminController.updateStatus);
ordersRouter.patch('/admin/:id/trash', requireAuth, adminController.trash);
ordersRouter.patch('/admin/:id/restore', requireAuth, adminController.restore);
ordersRouter.delete('/admin/:id/purge', requireAuth, requireRole('admin'), adminController.purge);

ordersRouter.post('/', ordersController.create);
ordersRouter.get('/track/:orderNumber', ordersController.track);
ordersRouter.post('/:orderNumber/receive', ordersController.receive);
