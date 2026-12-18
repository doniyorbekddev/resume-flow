import path from 'path';
import dotenv from 'dotenv';
import { z } from 'zod';

// Load backend/.env first, then fall back to root .env.local (where `neon deploy` pulls env vars)
dotenv.config();
dotenv.config({ path: path.resolve(__dirname, '../../../.env.local') });

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  APP_NAME: z.string().default('ResumeFlow'),
  FRONTEND_URL: z.string().default('http://localhost:3000'),
  DATABASE_URL: z.string().default('postgresql://resumeflow:resumeflow_dev_password@localhost:5432/resumeflow'),
  DATABASE_URL_UNPOOLED: z.string().optional(),
  JWT_SECRET: z.string().min(16).default('dev-only-jwt-secret-change-me-in-production-12345'),
  COOKIE_DOMAIN: z.string().optional(),
  GOOGLE_CLIENT_ID: z.string().optional().default(''),
  GOOGLE_CLIENT_SECRET: z.string().optional().default(''),
  GOOGLE_CALLBACK_URL: z.string().optional().default(''),
  AI_PROVIDER: z.enum(['openai', 'gemini']).default('openai'),
  AI_API_KEY: z.string().optional().default(''),
  AI_MODEL: z.string().optional().default(''),
  PUPPETEER_EXECUTABLE_PATH: z.string().optional().default(''),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const allowedOrigins = parsed.data.FRONTEND_URL.split(',')
  .map((origin) => origin.trim().replace(/\/+$/, ''))
  .filter(Boolean);

export const env = {
  ...parsed.data,
  isProd: parsed.data.NODE_ENV === 'production',
  isTest: parsed.data.NODE_ENV === 'test',
  allowedOrigins,
  primaryFrontendUrl: allowedOrigins[0] || 'http://localhost:3000',
  googleCallbackUrl:
    parsed.data.GOOGLE_CALLBACK_URL?.trim() ||
    `http://localhost:${parsed.data.PORT}/api/auth/google/callback`,
};
