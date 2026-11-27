import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/errors';
import { sendError } from '../utils/response';
import { env } from '../config/env';

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return sendError(res, err.statusCode, err.code, err.message, err.details);
  }

  if (err instanceof ZodError || (err instanceof Error && err.name === 'ZodError' && 'flatten' in err)) {
    const zodErr = err as ZodError;
    return sendError(res, 400, 'VALIDATION_ERROR', 'Validation failed', zodErr.flatten().fieldErrors);
  }

  // Handle Prisma unique constraint or invalid UUID errors cleanly
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const prismaCode = (err as { code?: string }).code;
    if (prismaCode === 'P2002') {
      return sendError(res, 409, 'CONFLICT', 'A record with this value already exists');
    }
    if (prismaCode === 'P2025' || prismaCode === 'P2023') {
      return sendError(res, 404, 'NOT_FOUND', 'Requested resource was not found');
    }
  }

  if (!env.isTest) {
    console.error('Unhandled error:', err);
  }

  return sendError(res, 500, 'INTERNAL_ERROR', 'An unexpected error occurred');
}
