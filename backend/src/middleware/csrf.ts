import type { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';
import { ForbiddenError } from '../utils/errors';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * Origin-based CSRF protection for cookie-authenticated state-changing requests.
 */
export function csrfOriginCheck(req: Request, _res: Response, next: NextFunction) {
  if (SAFE_METHODS.has(req.method) || env.isTest) {
    return next();
  }

  const origin = req.headers.origin;
  if (!origin) {
    // Allow non-browser API clients (e.g. curl/Postman) when no Origin header is sent,
    // while browsers always attach Origin on cross-site state-changing requests.
    return next();
  }

  if (!env.allowedOrigins.includes(origin)) {
    return next(new ForbiddenError('Invalid request origin'));
  }

  return next();
}
