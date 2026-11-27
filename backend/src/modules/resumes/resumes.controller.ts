import type { Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../../middleware/auth';
import {
  listUserResumes,
  getUserResumeById,
  createUserResume,
  updateUserResume,
  deleteUserResume,
  duplicateUserResume,
  extractResumeRenderData,
} from './resumes.service';
import { generateResumePdf, buildPdfFilename } from '../pdf/pdf.service';
import { sendSuccess } from '../../utils/response';

export async function listResumesHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const resumes = await listUserResumes(req.user!.id);
    return sendSuccess(res, { resumes });
  } catch (err) {
    return next(err);
  }
}

export async function createResumeHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const resume = await createUserResume(req.user!.id, req.body);
    return sendSuccess(res, { resume }, 201, 'Resume created');
  } catch (err) {
    return next(err);
  }
}

export async function getResumeHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const id = String(req.params.id);
    const resume = await getUserResumeById(req.user!.id, id);
    return sendSuccess(res, { resume });
  } catch (err) {
    return next(err);
  }
}

export async function updateResumeHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const id = String(req.params.id);
    const resume = await updateUserResume(req.user!.id, id, req.body);
    return sendSuccess(res, { resume }, 200, 'Resume saved');
  } catch (err) {
    return next(err);
  }
}

export async function deleteResumeHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const id = String(req.params.id);
    const result = await deleteUserResume(req.user!.id, id);
    return sendSuccess(res, result, 200, 'Resume deleted');
  } catch (err) {
    return next(err);
  }
}

export async function duplicateResumeHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const id = String(req.params.id);
    const resume = await duplicateUserResume(req.user!.id, id);
    return sendSuccess(res, { resume }, 201, 'Resume duplicated');
  } catch (err) {
    return next(err);
  }
}

export async function exportResumePdfHandler(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const id = String(req.params.id);
    const resume = await getUserResumeById(req.user!.id, id);
    const renderData = extractResumeRenderData(resume);
    const pdfBuffer = await generateResumePdf(renderData);
    const filename = buildPdfFilename(renderData.content.personalInfo?.fullName, resume.title);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Content-Length', pdfBuffer.length.toString());
    return res.status(200).send(pdfBuffer);
  } catch (err) {
    return next(err);
  }
}
