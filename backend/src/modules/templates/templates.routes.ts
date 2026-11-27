import { Router } from 'express';
import { TEMPLATES } from '@resumeflow/shared';
import { sendSuccess } from '../../utils/response';
import { NotFoundError } from '../../utils/errors';

const router = Router();

router.get('/', (_req, res) => {
  return sendSuccess(res, { templates: TEMPLATES });
});

router.get('/:id', (req, res, next) => {
  const template = TEMPLATES.find((t) => t.id === req.params.id);
  if (!template) {
    return next(new NotFoundError('Template not found'));
  }
  return sendSuccess(res, { template });
});

export default router;
