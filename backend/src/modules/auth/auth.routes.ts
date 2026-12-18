import { Router } from 'express';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '@resumeflow/shared';
import {
  registerHandler,
  loginHandler,
  logoutHandler,
  meHandler,
  forgotPasswordHandler,
  resetPasswordHandler,
  authProvidersHandler,
  googleAuthStartHandler,
  googleAuthCallbackHandler,
} from './auth.controller';
import { validateBody } from '../../middleware/validate';
import { requireAuth } from '../../middleware/auth';
import { authLimiter } from '../../middleware/rateLimit';

const router = Router();

router.get('/providers', authProvidersHandler);
router.get('/google', authLimiter, googleAuthStartHandler);
router.get('/google/callback', authLimiter, googleAuthCallbackHandler);
router.post('/register', authLimiter, validateBody(registerSchema), registerHandler);
router.post('/login', authLimiter, validateBody(loginSchema), loginHandler);
router.post('/logout', logoutHandler);
router.get('/me', requireAuth, meHandler);
router.post('/forgot-password', authLimiter, validateBody(forgotPasswordSchema), forgotPasswordHandler);
router.post('/reset-password', authLimiter, validateBody(resetPasswordSchema), resetPasswordHandler);

export default router;
