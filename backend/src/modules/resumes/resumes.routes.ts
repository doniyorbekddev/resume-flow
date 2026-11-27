import { Router } from 'express';
import { createResumeSchema, updateResumeSchema } from '@resumeflow/shared';
import { requireAuth } from '../../middleware/auth';
import { validateBody, validateUuidParam } from '../../middleware/validate';
import { pdfLimiter } from '../../middleware/rateLimit';
import {
  listResumesHandler,
  createResumeHandler,
  getResumeHandler,
  updateResumeHandler,
  deleteResumeHandler,
  duplicateResumeHandler,
  exportResumePdfHandler,
} from './resumes.controller';

const router = Router();

router.use(requireAuth);

router.get('/', listResumesHandler);
router.post('/', validateBody(createResumeSchema), createResumeHandler);
router.get('/:id', validateUuidParam('id'), getResumeHandler);
router.patch('/:id', validateUuidParam('id'), validateBody(updateResumeSchema), updateResumeHandler);
router.delete('/:id', validateUuidParam('id'), deleteResumeHandler);
router.post('/:id/duplicate', validateUuidParam('id'), duplicateResumeHandler);
router.post('/:id/pdf', pdfLimiter, validateUuidParam('id'), exportResumePdfHandler);

export default router;
