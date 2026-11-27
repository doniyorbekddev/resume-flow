import type { Request, Response, NextFunction } from 'express';
import {
  registerUser,
  authenticateUser,
  requestPasswordReset,
  resetPasswordWithToken,
} from './auth.service';
import {
  signSessionToken,
  setAuthCookie,
  clearAuthCookie,
  type AuthenticatedRequest,
} from '../../middleware/auth';
import { sendSuccess } from '../../utils/response';
import { env } from '../../config/env';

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
