import express from 'express';
import cors from 'cors';
import { env } from './shared/config/env.js';
import { errorHandler, notFoundHandler } from './shared/middleware/error-handler.js';
import { createRateLimiter } from './shared/middleware/rate-limit.js';
import { securityGuard } from './shared/middleware/security-guard.js';
import { authRouter } from './features/auth/auth.routes.js';
import { imagesRouter } from './features/images/images.routes.js';
import { categoriesRouter } from './features/categories/categories.routes.js';
import { productsRouter } from './features/products/products.routes.js';
import { discountsRouter } from './features/discounts/discounts.routes.js';
import { ordersRouter } from './features/orders/orders.routes.js';
import { quotesRouter } from './features/quotes/quotes.routes.js';
import { reviewsRouter } from './features/reviews/reviews.routes.js';
import { supportRouter } from './features/support/support.routes.js';
import { tipsRouter } from './features/tips/tips.routes.js';
import { auditRouter } from './features/audit/audit.routes.js';
import { systemRouter } from './features/system/system.routes.js';
import { visitorsRouter } from './features/visitors/visitors.routes.js';
import { getSystemHealth } from './features/system/system.service.js';

/**
 * Creates and configures the Express modular monolith application.
 * Security headers and no-store cache rules are applied before any route handlers.
 */
export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    next();
  });

  const globalApiLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    max: 150,
    message: 'Too many requests from this IP. Please slow down.',
  });

  app.use(securityGuard);

  // Prevent browsers from caching admin or order API responses.
  app.use('/api', globalApiLimiter, (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  app.use(cors({ origin: env.clientOrigin }));
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', async (_req, res) => {
    const health = await getSystemHealth();
    res.json(health);
  });

  app.use('/api/auth', authRouter);
  app.use('/api/images', imagesRouter);
  app.use('/api/categories', categoriesRouter);
  app.use('/api/products', productsRouter);
  app.use('/api/discounts', discountsRouter);
  app.use('/api/orders', ordersRouter);
  app.use('/api/quotes', quotesRouter);
  app.use('/api/reviews', reviewsRouter);
  app.use('/api/support', supportRouter);
  app.use('/api/tips', tipsRouter);
  app.use('/api/audit', auditRouter);
  app.use('/api/system', systemRouter);
  app.use('/api/visitors', visitorsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
