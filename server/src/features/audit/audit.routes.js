import { Router } from 'express';
import { requireAuth } from '../../shared/middleware/auth-guard.js';
import * as auditController from './audit.controller.js';

export const auditRouter = Router();

auditRouter.get('/', requireAuth, auditController.list);
