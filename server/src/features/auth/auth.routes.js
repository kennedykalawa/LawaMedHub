import { Router } from 'express';
import { requireAuth, requireRole } from '../../shared/middleware/auth-guard.js';
import { createRateLimiter } from '../../shared/middleware/rate-limit.js';
import * as authController from './auth.controller.js';

export const authRouter = Router();

// Refund successful logins so legitimate admins are never locked out.
const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  skipSuccessful: true,
  message: 'Too many failed login attempts. Try again in 15 minutes.',
});

authRouter.post('/login', loginLimiter, authController.login);
authRouter.get('/me', requireAuth, authController.me);
authRouter.get('/team', requireAuth, requireRole('admin'), authController.listTeam);
authRouter.post('/team', requireAuth, requireRole('admin'), authController.createTeamMember);
authRouter.patch('/team/:id/active', requireAuth, requireRole('admin'), authController.toggleTeamMember);
