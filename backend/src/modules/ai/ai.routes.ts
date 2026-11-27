import { Router } from 'express';
import {
  aiSummarySchema,
  aiImproveExperienceSchema,
  aiGenerateBulletsSchema,
  aiSuggestSkillsSchema,
  aiTranslateSchema,
} from '@resumeflow/shared';
import { requireAuth } from '../../middleware/auth';
import { validateBody } from '../../middleware/validate';
import { aiLimiter } from '../../middleware/rateLimit';
import {
  aiStatusHandler,
  aiSummaryHandler,
  aiImproveExperienceHandler,
  aiGenerateBulletsHandler,
  aiSuggestSkillsHandler,
  aiTranslateHandler,
} from './ai.controller';

const router = Router();

router.use(requireAuth);

router.get('/status', aiStatusHandler);
router.post('/summary', aiLimiter, validateBody(aiSummarySchema), aiSummaryHandler);
router.post('/improve-experience', aiLimiter, validateBody(aiImproveExperienceSchema), aiImproveExperienceHandler);
router.post('/generate-bullets', aiLimiter, validateBody(aiGenerateBulletsSchema), aiGenerateBulletsHandler);
router.post('/suggest-skills', aiLimiter, validateBody(aiSuggestSkillsSchema), aiSuggestSkillsHandler);
router.post('/translate', aiLimiter, validateBody(aiTranslateSchema), aiTranslateHandler);

export default router;
