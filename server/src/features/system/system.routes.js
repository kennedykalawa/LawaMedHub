import { Router } from 'express';
import { getSystemHealth } from './system.service.js';

export const systemRouter = Router();

systemRouter.get('/health', async (_req, res, next) => {
  try {
    const health = await getSystemHealth();
    res.json(health);
  } catch (err) {
    next(err);
  }
});
