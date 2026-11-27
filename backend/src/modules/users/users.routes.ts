import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, type AuthenticatedRequest } from '../../middleware/auth';
import { validateBody } from '../../middleware/validate';
import { prisma } from '../../lib/prisma';
import { sendSuccess } from '../../utils/response';

const router = Router();

const updateProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(100).optional(),
  preferredLocale: z.enum(['en', 'uz']).optional(),
});

router.patch('/me', requireAuth, validateBody(updateProfileSchema), async (req: AuthenticatedRequest, res, next) => {
  try {
    const updated = await prisma.user.update({
      where: { id: req.user!.id },
      data: req.body,
      select: {
        id: true,
        fullName: true,
        email: true,
        preferredLocale: true,
        createdAt: true,
      },
    });
    return sendSuccess(res, { user: updated });
  } catch (err) {
    return next(err);
  }
});

export default router;
