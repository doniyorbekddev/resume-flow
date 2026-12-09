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
  if (origin) {
    if (!env.allowedOrigins.includes(origin)) {
      return next(new ForbiddenError('Invalid request origin'));
    }
    return next();
  }

  const referer = req.headers.referer;
  if (referer) {
    try {
      const refOrigin = new URL(referer).origin;
      if (!env.allowedOrigins.includes(refOrigin)) {
        return next(new ForbiddenError('Invalid request referer'));
      }
    } catch {
      return next(new ForbiddenError('Invalid request referer'));
    }
  }

  return next();
}
