const SUSPICIOUS_PATTERNS = [/\.\.\//, /<script\b/i, /\bunion\s+select\b/i];

/**
 * Lightweight request guard rejecting obvious path traversal and injection probes.
 */
export function securityGuard(req, res, next) {
  const target = `${req.originalUrl || ''}`;
  if (SUSPICIOUS_PATTERNS.some((pattern) => pattern.test(target))) {
    return res.status(400).json({ error: 'Invalid request parameters' });
  }
  return next();
}
