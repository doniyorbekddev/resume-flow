import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Readable } from 'stream';
import { Socket } from 'net';
import http from 'http';
import crypto from 'crypto';
import type { Express } from 'express';

// Stateful in-memory Prisma mock for fast, deterministic API integration tests
const store = {
  users: new Map<string, any>(),
  resumes: new Map<string, any>(),
  templates: new Map<string, any>(),
  aiUsageLogs: [] as any[],
};

vi.mock('../src/lib/prisma', () => {
  return {
    prisma: {
      $queryRaw: vi.fn(async () => [{ '?column?': 1 }]),
      user: {
        findUnique: vi.fn(async ({ where, select }: any) => {
          let found: any = null;
          if (where.email) {
            found = Array.from(store.users.values()).find((u) => u.email === where.email) ?? null;
          } else if (where.id) {
            found = store.users.get(where.id) ?? null;
          }
          if (!found) return null;
          if (!select) return found;
          const projected: Record<string, any> = {};
          for (const [k, v] of Object.entries(select)) {
            if (v) projected[k] = found[k];
          }
          return projected;
        }),
        create: vi.fn(async ({ data }: any) => {
          const now = new Date();
          const user = {
            id: crypto.randomUUID(),
            fullName: data.fullName,
            email: data.email,
            passwordHash: data.passwordHash,
            preferredLocale: data.preferredLocale ?? 'en',
            createdAt: now,
            updatedAt: now,
          };
          store.users.set(user.id, user);
          return user;
        }),
        update: vi.fn(async ({ where, data, select }: any) => {
          const existing = store.users.get(where.id);
          const updated = { ...existing, ...data, updatedAt: new Date() };
          store.users.set(where.id, updated);
          if (!select) return updated;
          const projected: Record<string, any> = {};
          for (const [k, v] of Object.entries(select)) {
            if (v) projected[k] = updated[k];
          }
          return projected;
        }),
      },
      template: {
        upsert: vi.fn(async ({ where, create }: any) => {
          if (!store.templates.has(where.id)) {
            store.templates.set(where.id, create);
          }
          return store.templates.get(where.id);
        }),
      },
      resume: {
        findMany: vi.fn(async ({ where }: any) => {
          return Array.from(store.resumes.values())
            .filter((r) => r.userId === where.userId)
            .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
        }),
        findFirst: vi.fn(async ({ where }: any) => {
          const found = store.resumes.get(where.id);
          if (!found || found.userId !== where.userId) return null;
          return found;
        }),
        create: vi.fn(async ({ data }: any) => {
          const now = new Date();
          const resume = {
            id: crypto.randomUUID(),
            userId: data.userId,
            title: data.title,
            status: data.status ?? 'DRAFT',
            templateId: data.templateId ?? 'modern',
            language: data.language ?? 'en',
            themeSettings: data.themeSettings,
            content: data.content,
            createdAt: now,
            updatedAt: now,
          };
          store.resumes.set(resume.id, resume);
          return resume;
        }),
        update: vi.fn(async ({ where, data }: any) => {
          const existing = store.resumes.get(where.id);
          const updated = { ...existing, ...data, updatedAt: new Date() };
          store.resumes.set(where.id, updated);
          return updated;
        }),
        delete: vi.fn(async ({ where }: any) => {
          const existing = store.resumes.get(where.id);
          store.resumes.delete(where.id);
          return existing;
        }),
      },
      aiUsageLog: {
        create: vi.fn(async ({ data }: any) => {
          store.aiUsageLogs.push(data);
          return data;
        }),
      },
    },
  };
});

vi.mock('../src/modules/pdf/pdf.service', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/modules/pdf/pdf.service')>();
  return {
    ...actual,
    generateResumePdf: vi.fn(async () => Buffer.from('%PDF-1.4\n%Mocked PDF Content\n%%EOF')),
  };
});

import { createApp } from '../src/app';
import { renderResumeHtml } from '../src/modules/pdf/templateRenderer';
import { buildPdfFilename } from '../src/modules/pdf/pdf.service';
import { SHOWCASE_SAMPLE_CONTENT, createDefaultThemeSettings, TEMPLATE_IDS } from '@resumeflow/shared';

/**
 * In-memory HTTP dispatcher for Express that executes the full middleware & routing
 * pipeline without binding a TCP port.
 */
async function invokeApp(
  expressApp: Express,
  opts: {
    method: string;
    url: string;
    body?: unknown;
    cookies?: string[];
  },
): Promise<{ status: number; headers: Record<string, string | string[] | undefined>; body: any; rawBody: Buffer }> {
  return new Promise((resolve, reject) => {
    const payload = opts.body !== undefined ? Buffer.from(JSON.stringify(opts.body)) : Buffer.alloc(0);
    const socket = new Socket();
    const req = new http.IncomingMessage(socket);
    req.method = opts.method;
    req.url = opts.url;
    req.headers = {
      host: 'localhost:4000',
      ...(opts.body !== undefined
        ? {
            'content-type': 'application/json',
            'content-length': String(payload.length),
          }
        : {}),
      ...(opts.cookies?.length
        ? { cookie: opts.cookies.map((c) => c.split(';')[0]).join('; ') }
        : {}),
    };

    const chunks: Buffer[] = [];
    const res = new http.ServerResponse(req);
    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);

    res.write = ((chunk: any, ...args: any[]) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      return origWrite(chunk, ...args);
    }) as any;

    res.end = ((chunk?: any, ...args: any[]) => {
      if (chunk && typeof chunk !== 'function') {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const rawBody = Buffer.concat(chunks);
      const headers: Record<string, string | string[] | undefined> = {};
      for (const [k, v] of Object.entries(res.getHeaders())) {
        headers[k.toLowerCase()] = Array.isArray(v) ? v.map(String) : v !== undefined ? String(v) : undefined;
      }
      let parsed: any = null;
      try {
        parsed = JSON.parse(rawBody.toString('utf8'));
      } catch {
        parsed = rawBody.toString('utf8');
      }
      resolve({ status: res.statusCode, headers, body: parsed, rawBody });
      return origEnd(chunk, ...args);
    }) as any;

    // Push request body asynchronously on next tick so Express body-parser attaches listeners first
    process.nextTick(() => {
      if (payload.length > 0) {
        Readable.prototype.push.call(req, payload);
      }
      Readable.prototype.push.call(req, null);
    });

    try {
      expressApp(req, res);
    } catch (err) {
      reject(err);
    }
  });
}

const app = createApp();

describe('ResumeFlow API', () => {
  beforeEach(() => {
    store.users.clear();
    store.resumes.clear();
    store.templates.clear();
    store.aiUsageLogs.length = 0;
  });

  async function registerAndGetCookie(email: string, fullName = 'Test User') {
    const res = await invokeApp(app, {
      method: 'POST',
      url: '/api/auth/register',
      body: {
        fullName,
        email,
        password: 'Password123',
        acceptTerms: true,
      },
    });
    expect(res.status).toBe(201);
    const cookies = res.headers['set-cookie'];
    expect(cookies).toBeDefined();
    return Array.isArray(cookies) ? cookies : [String(cookies)];
  }

  describe('Search engine indexing protection', () => {
    it('marks every API response noindex and disallows crawling the API host', async () => {
      const health = await invokeApp(app, { method: 'GET', url: '/api/health' });
      expect(health.headers['x-robots-tag']).toBe('noindex, nofollow');

      const privateRes = await invokeApp(app, { method: 'GET', url: '/api/resumes' });
      expect(privateRes.status).toBe(401);
      expect(privateRes.headers['x-robots-tag']).toBe('noindex, nofollow');

      const robots = await invokeApp(app, { method: 'GET', url: '/robots.txt' });
      expect(robots.status).toBe(200);
      expect(String(robots.body)).toContain('Disallow: /');
    });
  });

  describe('Auth & Session', () => {
    it('registers a user, sets HttpOnly cookie, and returns /me', async () => {
      const cookies = await registerAndGetCookie('alice@example.com', 'Alice Karimova');
      expect(cookies[0]).toContain('HttpOnly');

      const meRes = await invokeApp(app, { method: 'GET', url: '/api/auth/me', cookies });
      expect(meRes.status).toBe(200);
      expect(meRes.body.data.user.email).toBe('alice@example.com');
      expect(meRes.body.data.user.passwordHash).toBeUndefined();
    });

    it('rejects duplicate email registration and invalid passwords', async () => {
      await registerAndGetCookie('dup@example.com');
      const dupRes = await invokeApp(app, {
        method: 'POST',
        url: '/api/auth/register',
        body: {
          fullName: 'Duplicate',
          email: 'dup@example.com',
          password: 'Password123',
          acceptTerms: true,
        },
      });
      expect(dupRes.status).toBe(409);

      const weakRes = await invokeApp(app, {
        method: 'POST',
        url: '/api/auth/register',
        body: {
          fullName: 'Weak',
          email: 'weak@example.com',
          password: 'short',
          acceptTerms: true,
        },
      });
      expect(weakRes.status).toBe(400);
    });

    it('logs in with valid credentials and rejects wrong password', async () => {
      await registerAndGetCookie('bob@example.com', 'Bobur Alimov');

      const badLogin = await invokeApp(app, {
        method: 'POST',
        url: '/api/auth/login',
        body: { email: 'bob@example.com', password: 'WrongPassword1' },
      });
      expect(badLogin.status).toBe(401);

      const goodLogin = await invokeApp(app, {
        method: 'POST',
        url: '/api/auth/login',
        body: { email: 'bob@example.com', password: 'Password123' },
      });
      expect(goodLogin.status).toBe(200);
      expect(goodLogin.body.data.user.email).toBe('bob@example.com');
    });

    it('blocks unauthenticated access to private endpoints', async () => {
      const res = await invokeApp(app, { method: 'GET', url: '/api/resumes' });
      expect(res.status).toBe(401);
    });

    it('reports Google OAuth provider status and handles unconfigured redirect gracefully', async () => {
      const providersRes = await invokeApp(app, { method: 'GET', url: '/api/auth/providers' });
      expect(providersRes.status).toBe(200);
      expect(providersRes.body.data.google).toBe(false);

      const startRes = await invokeApp(app, { method: 'GET', url: '/api/auth/google?from=register' });
      expect(startRes.status).toBe(302);
      expect(String(startRes.headers.location)).toContain('/register?error=google_not_configured');
    });
  });

  describe('Resumes CRUD & Ownership Protection', () => {
    it('creates, updates, duplicates, exports PDF, and deletes a resume', async () => {
      const cookies = await registerAndGetCookie('owner@example.com', 'Doniyorbek Tursunov');

      const createRes = await invokeApp(app, {
        method: 'POST',
        url: '/api/resumes',
        cookies,
        body: { title: 'Software Engineer CV', templateId: 'modern', language: 'en' },
      });
      expect(createRes.status).toBe(201);
      const resumeId = createRes.body.data.resume.id;

      const updateRes = await invokeApp(app, {
        method: 'PATCH',
        url: `/api/resumes/${resumeId}`,
        cookies,
        body: {
          title: 'Senior Engineer CV',
          templateId: 'executive',
          content: SHOWCASE_SAMPLE_CONTENT,
        },
      });
      expect(updateRes.status).toBe(200);
      expect(updateRes.body.data.resume.title).toBe('Senior Engineer CV');
      expect(updateRes.body.data.resume.templateId).toBe('executive');

      const dupRes = await invokeApp(app, {
        method: 'POST',
        url: `/api/resumes/${resumeId}/duplicate`,
        cookies,
      });
      expect(dupRes.status).toBe(201);
      expect(dupRes.body.data.resume.title).toContain('(Copy)');

      const pdfRes = await invokeApp(app, {
        method: 'POST',
        url: `/api/resumes/${resumeId}/pdf`,
        cookies,
      });
      expect(pdfRes.status).toBe(200);
      expect(String(pdfRes.headers['content-type'])).toContain('application/pdf');
      expect(String(pdfRes.headers['content-disposition'])).toContain('Azizbek_Karimov_CV.pdf');
      expect(pdfRes.rawBody.toString('utf8')).toContain('%PDF-1.4');

      const delRes = await invokeApp(app, {
        method: 'DELETE',
        url: `/api/resumes/${resumeId}`,
        cookies,
      });
      expect(delRes.status).toBe(200);

      const getDeleted = await invokeApp(app, {
        method: 'GET',
        url: `/api/resumes/${resumeId}`,
        cookies,
      });
      expect(getDeleted.status).toBe(404);
    });

    it('prevents another user from reading, updating, duplicating, exporting, or deleting a resume', async () => {
      const userACookies = await registerAndGetCookie('usera@example.com', 'User A');
      const userBCookies = await registerAndGetCookie('userb@example.com', 'User B');

      const createRes = await invokeApp(app, {
        method: 'POST',
        url: '/api/resumes',
        cookies: userACookies,
        body: { title: 'Private CV', templateId: 'classic' },
      });
      const resumeId = createRes.body.data.resume.id;

      expect((await invokeApp(app, { method: 'GET', url: `/api/resumes/${resumeId}`, cookies: userBCookies })).status).toBe(404);
      expect(
        (
          await invokeApp(app, {
            method: 'PATCH',
            url: `/api/resumes/${resumeId}`,
            cookies: userBCookies,
            body: { title: 'Hacked' },
          })
        ).status,
      ).toBe(404);
      expect(
        (await invokeApp(app, { method: 'POST', url: `/api/resumes/${resumeId}/duplicate`, cookies: userBCookies }))
          .status,
      ).toBe(404);
      expect(
        (await invokeApp(app, { method: 'POST', url: `/api/resumes/${resumeId}/pdf`, cookies: userBCookies })).status,
      ).toBe(404);
      expect(
        (await invokeApp(app, { method: 'DELETE', url: `/api/resumes/${resumeId}`, cookies: userBCookies })).status,
      ).toBe(404);
    });
  });

  describe('AI Validation & Unconfigured Handling', () => {
    it('validates AI request bodies and returns clear 503 when AI_API_KEY is not configured', async () => {
      const cookies = await registerAndGetCookie('aiuser@example.com');

      const invalidRes = await invokeApp(app, {
        method: 'POST',
        url: '/api/ai/suggest-skills',
        cookies,
        body: { title: '' },
      });
      expect(invalidRes.status).toBe(400);

      const unconfiguredRes = await invokeApp(app, {
        method: 'POST',
        url: '/api/ai/suggest-skills',
        cookies,
        body: { title: 'Frontend Developer', language: 'en' },
      });
      expect(unconfiguredRes.status).toBe(503);
      expect(unconfiguredRes.body.error.code).toBe('AI_NOT_CONFIGURED');
    });
  });

  describe('Templates & PDF HTML Renderer', () => {
    it('serves template catalog via API and returns 404 for unknown template', async () => {
      const listRes = await invokeApp(app, { method: 'GET', url: '/api/templates' });
      expect(listRes.status).toBe(200);
      expect(listRes.body.data.templates).toHaveLength(6);

      const missingRes = await invokeApp(app, { method: 'GET', url: '/api/templates/nonexistent' });
      expect(missingRes.status).toBe(404);
    });

    it('rejects unsafe photoUrl values and updates user profile', async () => {
      const cookies = await registerAndGetCookie('sec@example.com', 'Security Tester');

      const badPhotoRes = await invokeApp(app, {
        method: 'POST',
        url: '/api/resumes',
        cookies,
        body: {
          title: 'XSS Test',
          content: {
            personalInfo: { photoUrl: 'javascript:alert(1)' },
          },
        },
      });
      expect(badPhotoRes.status).toBe(400);

      const profileRes = await invokeApp(app, {
        method: 'PATCH',
        url: '/api/users/me',
        cookies,
        body: { fullName: 'Updated Name', preferredLocale: 'uz' },
      });
      expect(profileRes.status).toBe(200);
      expect(profileRes.body.data.user.fullName).toBe('Updated Name');
      expect(profileRes.body.data.user.preferredLocale).toBe('uz');

      const aiStatusRes = await invokeApp(app, { method: 'GET', url: '/api/ai/status', cookies });
      expect(aiStatusRes.status).toBe(200);
      expect(aiStatusRes.body.data.configured).toBe(false);
    });

    it('renders clean HTML for all 6 templates and sanitizes filenames', () => {
      for (const templateId of TEMPLATE_IDS) {
        const html = renderResumeHtml({
          templateId,
          language: 'en',
          themeSettings: createDefaultThemeSettings(),
          content: SHOWCASE_SAMPLE_CONTENT,
        });
        expect(html).toContain('Azizbek Karimov');
        expect(html).toContain(`tpl-${templateId}`);
      }
      expect(buildPdfFilename('Doniyorbek Tursunov', 'My CV')).toBe('Doniyorbek_Tursunov_CV.pdf');
    });
  });
});
