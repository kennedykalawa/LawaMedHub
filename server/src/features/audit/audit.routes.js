import { Router } from 'express';
import { requireAuth, requireRole } from '../../shared/middleware/auth-guard.js';
import * as auditController from './audit.controller.js';

export const auditRouter = Router();

auditRouter.get('/', requireAuth, requireRole('admin'), auditController.list);
