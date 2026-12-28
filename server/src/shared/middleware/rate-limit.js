/**
 * Creates an in-memory sliding-window rate limiter middleware.
 * When skipSuccessful is true, 2xx/3xx responses refund their bucket slot.
 */
export function createRateLimiter({
  windowMs = 60_000,
  max = 100,
  message = 'Too many requests. Please try again later.',
  skipSuccessful = false,
} = {}) {
  const hits = new Map();

  return (req, res, next) => {
    const key = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const record = hits.get(key) || { count: 0, resetAt: now + windowMs };

    if (now > record.resetAt) {
      record.count = 0;
      record.resetAt = now + windowMs;
    }

    if (record.count >= max) {
      return res.status(429).json({ error: message });
    }

    record.count += 1;
    hits.set(key, record);

    if (skipSuccessful) {
      res.on('finish', () => {
        if (res.statusCode < 400 && record.count > 0) {
          record.count -= 1;
        }
      });
    }

    return next();
  };
}
