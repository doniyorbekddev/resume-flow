import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { prisma } from '../lib/prisma';
import { UnauthorizedError } from '../utils/errors';

export const AUTH_COOKIE_NAME = 'rf_session';

export interface AuthTokenPayload {
  sub: string;
  email: string;
}

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    fullName: string;
    preferredLocale: string;
    createdAt: Date;
  };
}

export function signSessionToken(payload: AuthTokenPayload, rememberMe = false): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: rememberMe ? '30d' : '7d',
  });
}

export function setAuthCookie(res: Response, token: string, rememberMe = false) {
  const maxAgeMs = (rememberMe ? 30 : 7) * 24 * 60 * 60 * 1000;
  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    maxAge: maxAgeMs,
    path: '/',
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  });
}

export function clearAuthCookie(res: Response) {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    path: '/',
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
  });
}

export async function requireAuth(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
  try {
    const token = req.cookies?.[AUTH_COOKIE_NAME];
    if (!token || typeof token !== 'string') {
      return next(new UnauthorizedError('Authentication required'));
    }

    let decoded: AuthTokenPayload;
    try {
      decoded = jwt.verify(token, env.JWT_SECRET) as AuthTokenPayload;
    } catch {
      return next(new UnauthorizedError('Session expired or invalid'));
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      select: {
        id: true,
        email: true,
        fullName: true,
        preferredLocale: true,
        createdAt: true,
      },
    });

    if (!user) {
      return next(new UnauthorizedError('User account no longer exists'));
    }

    req.user = user;
    return next();
  } catch (err) {
    return next(err);
  }
}
