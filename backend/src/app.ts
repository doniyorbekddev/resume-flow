import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import { generalLimiter } from './middleware/rateLimit';
import { csrfOriginCheck } from './middleware/csrf';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './modules/auth/auth.routes';
import usersRoutes from './modules/users/users.routes';
import resumesRoutes from './modules/resumes/resumes.routes';
import templatesRoutes from './modules/templates/templates.routes';
import aiRoutes from './modules/ai/ai.routes';
import { prisma } from './lib/prisma';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  const corsOptions: cors.CorsOptions = {
    origin(origin, callback) {
      const normalized = origin?.replace(/\/+$/, '');
      if (!normalized || env.allowedOrigins.includes(normalized)) {
        return callback(null, true);
      }
      return callback(new Error('CORS origin not allowed'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  };

  app.use(cors(corsOptions));
  app.options('*', cors(corsOptions));

  // The API is never a search destination: keep every response out of search indexes.
  app.use((_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    next();
  });

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send('User-agent: *\nDisallow: /\n');
  });

  app.use(cookieParser());
  app.use(express.json({ limit: '4mb' }));
  app.use(generalLimiter);
  app.use(csrfOriginCheck);

  app.get('/api/health', async (_req, res) => {
    let database = 'unknown';
    try {
      await prisma.$queryRaw`SELECT 1`;
      database = 'connected';
    } catch {
      database = 'disconnected';
    }
    return res.status(200).json({
      success: true,
      data: {
        status: 'ok',
        app: env.APP_NAME,
        database,
        timestamp: new Date().toISOString(),
      },
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/users', usersRoutes);
  app.use('/api/resumes', resumesRoutes);
  app.use('/api/templates', templatesRoutes);
  app.use('/api/ai', aiRoutes);

  app.use((_req, res) => {
    res.status(404).json({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Endpoint not found',
      },
    });
  });

  app.use(errorHandler);

  return app;
}
