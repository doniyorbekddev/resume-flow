import crypto from 'crypto';
import type { Request, Response, NextFunction } from 'express';
import { TEMPLATE_IDS } from '@resumeflow/shared';
import {
  registerUser,
  authenticateUser,
  findOrCreateGoogleUser,
  requestPasswordReset,
  resetPasswordWithToken,
} from './auth.service';
import {
  isGoogleOAuthConfigured,
  buildGoogleAuthUrl,
  exchangeGoogleCodeForProfile,
} from './google.service';
import {
  signSessionToken,
  setAuthCookie,
  clearAuthCookie,
  type AuthenticatedRequest,
} from '../../middleware/auth';
import { sendSuccess } from '../../utils/response';
import { env } from '../../config/env';

const OAUTH_STATE_COOKIE = 'rf_oauth_state';

export async function registerHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await registerUser(req.body);
    const token = signSessionToken({ sub: user.id, email: user.email }, false);
    setAuthCookie(res, token, false);
    return sendSuccess(res, { user }, 201, 'Account created successfully');
  } catch (err) {
    return next(err);
  }
}

export async function loginHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await authenticateUser(req.body);
    const rememberMe = Boolean(req.body.rememberMe);
    const token = signSessionToken({ sub: user.id, email: user.email }, rememberMe);
    setAuthCookie(res, token, rememberMe);
    return sendSuccess(res, { user }, 200, 'Signed in successfully');
  } catch (err) {
    return next(err);
  }
}

export async function logoutHandler(_req: Request, res: Response) {
  clearAuthCookie(res);
  return sendSuccess(res, { loggedOut: true }, 200, 'Signed out successfully');
}

export async function meHandler(req: AuthenticatedRequest, res: Response) {
  return sendSuccess(res, { user: req.user }, 200);
}

export async function forgotPasswordHandler(req: Request, res: Response, next: NextFunction) {
  try {
    const { resetToken } = await requestPasswordReset(req.body.email);
    // In production, email the token via an SMTP/transactional email provider.
    // In development mode only, return a preview hint if a matching account exists so developers can test the flow.
    return sendSuccess(
      res,
      {
        message: 'If an account exists for that email, password reset instructions have been issued.',
        ...(env.NODE_ENV === 'development' && resetToken ? { devResetToken: resetToken } : {}),
      },
      200,
    );
  } catch (err) {
    return next(err);
  }
}

export async function resetPasswordHandler(req: Request, res: Response, next: NextFunction) {
  try {
    await resetPasswordWithToken(req.body.token, req.body.password);
    return sendSuccess(res, { reset: true }, 200, 'Password updated successfully');
  } catch (err) {
    return next(err);
  }
}

export function authProvidersHandler(_req: Request, res: Response) {
  return sendSuccess(res, { google: isGoogleOAuthConfigured() }, 200);
}

export function googleAuthStartHandler(req: Request, res: Response) {
  const from = req.query.from === 'register' ? 'register' : 'login';
  if (!isGoogleOAuthConfigured()) {
    return res.redirect(`${env.primaryFrontendUrl}/${from}?error=google_not_configured`);
  }

  const rawTemplate = typeof req.query.template === 'string' ? req.query.template : '';
  const template = (TEMPLATE_IDS as readonly string[]).includes(rawTemplate) ? rawTemplate : '';
  const nonce = crypto.randomBytes(24).toString('hex');
  const cookiePayload = JSON.stringify({ nonce, template, from });

  res.cookie(OAUTH_STATE_COOKIE, cookiePayload, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: 'lax',
    maxAge: 10 * 60 * 1000,
    path: '/api/auth/google',
  });

  return res.redirect(buildGoogleAuthUrl(nonce));
}

export async function googleAuthCallbackHandler(req: Request, res: Response) {
  const rawCookie = req.cookies?.[OAUTH_STATE_COOKIE];
  res.clearCookie(OAUTH_STATE_COOKIE, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: 'lax',
    path: '/api/auth/google',
  });

  let saved: { nonce?: string; template?: string; from?: string } = {};
  if (typeof rawCookie === 'string') {
    try {
      saved = JSON.parse(rawCookie);
    } catch {
      saved = {};
    }
  }
  const fallbackPage = saved.from === 'register' ? 'register' : 'login';

  if (req.query.error) {
    return res.redirect(`${env.primaryFrontendUrl}/${fallbackPage}?error=google_cancelled`);
  }

  const code = typeof req.query.code === 'string' ? req.query.code : '';
  const state = typeof req.query.state === 'string' ? req.query.state : '';

  if (!isGoogleOAuthConfigured()) {
    return res.redirect(`${env.primaryFrontendUrl}/${fallbackPage}?error=google_not_configured`);
  }

  if (!code || !state || !saved.nonce || state !== saved.nonce) {
    return res.redirect(`${env.primaryFrontendUrl}/${fallbackPage}?error=google_invalid_state`);
  }

  try {
    const profile = await exchangeGoogleCodeForProfile(code);
    const user = await findOrCreateGoogleUser(profile);
    const token = signSessionToken({ sub: user.id, email: user.email }, true);
    setAuthCookie(res, token, true);

    const nextPath =
      saved.template && (TEMPLATE_IDS as readonly string[]).includes(saved.template)
        ? `/builder/new?template=${encodeURIComponent(saved.template)}`
        : '/dashboard';

    return res.redirect(`${env.primaryFrontendUrl}${nextPath}`);
  } catch (err) {
    if (!env.isTest) {
      console.error('Google OAuth callback error:', err);
    }
    return res.redirect(`${env.primaryFrontendUrl}/${fallbackPage}?error=google_auth_failed`);
  }
}
