import type { Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../../middleware/auth';
import {
  generateOrImproveSummary,
  improveExperience,
  generateExperienceBullets,
  suggestSkills,
  translateContent,
} from './ai.service';
import { isAiConfigured } from './ai.provider';
import { env } from '../../config/env';
import { sendSuccess } from '../../utils/response';

export function aiStatusHandler(_req: AuthenticatedRequest, res: Response) {
  return sendSuccess(res, {
    configured: isAiConfigured(),
    provider: isAiConfigured() ? env.AI_PROVIDER : null,
  });
}

export async function aiSummaryHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const data = await generateOrImproveSummary(req.user!.id, req.body);
    return sendSuccess(res, data);
  } catch (err) {
    return next(err);
  }
}

export async function aiImproveExperienceHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const data = await improveExperience(req.user!.id, req.body);
    return sendSuccess(res, data);
  } catch (err) {
    return next(err);
  }
}

export async function aiGenerateBulletsHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const data = await generateExperienceBullets(req.user!.id, req.body);
    return sendSuccess(res, data);
  } catch (err) {
    return next(err);
  }
}

export async function aiSuggestSkillsHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const data = await suggestSkills(req.user!.id, req.body);
    return sendSuccess(res, data);
  } catch (err) {
    return next(err);
  }
}

export async function aiTranslateHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const data = await translateContent(req.user!.id, req.body);
    return sendSuccess(res, data);
  } catch (err) {
    return next(err);
  }
}
