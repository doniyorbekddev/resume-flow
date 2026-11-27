import { APP_CONFIG } from './config';
import type {
  UserDTO,
  ResumeDTO,
  CreateResumeInput,
  UpdateResumeInput,
  RegisterInput,
  LoginInput,
  AiSummaryInput,
  AiImproveExperienceInput,
  AiGenerateBulletsInput,
  AiSuggestSkillsInput,
  AiTranslateInput,
  TemplateMetadata,
} from '@resumeflow/shared';

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(message: string, status: number, code = 'API_ERROR', details?: unknown) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${APP_CONFIG.apiUrl}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

  const json = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      json?.error?.message || `Request failed (${res.status})`,
      res.status,
      json?.error?.code || 'API_ERROR',
      json?.error?.details,
    );
  }

  return json.data as T;
}

export const api = {
  auth: {
    register: (data: RegisterInput) =>
      request<{ user: UserDTO }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    login: (data: LoginInput) =>
      request<{ user: UserDTO }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    logout: () => request<{ loggedOut: boolean }>('/auth/logout', { method: 'POST' }),
    me: () => request<{ user: UserDTO }>('/auth/me'),
    forgotPassword: (email: string) =>
      request<{ message: string; devResetToken?: string }>('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      }),
    resetPassword: (token: string, password: string) =>
      request<{ reset: boolean }>('/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({ token, password }),
      }),
  },

  resumes: {
    list: () => request<{ resumes: ResumeDTO[] }>('/resumes'),
    get: (id: string) => request<{ resume: ResumeDTO }>(`/resumes/${id}`),
    create: (data: Partial<CreateResumeInput>) =>
      request<{ resume: ResumeDTO }>('/resumes', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    update: (id: string, data: UpdateResumeInput) =>
      request<{ resume: ResumeDTO }>(`/resumes/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      request<{ deletedId: string }>(`/resumes/${id}`, {
        method: 'DELETE',
      }),
    duplicate: (id: string) =>
      request<{ resume: ResumeDTO }>(`/resumes/${id}/duplicate`, {
        method: 'POST',
      }),
    exportPdf: async (id: string): Promise<{ blob: Blob; filename: string }> => {
      const res = await fetch(`${APP_CONFIG.apiUrl}/resumes/${id}/pdf`, {
        method: 'POST',
        credentials: 'include',
      });

      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new ApiError(
          json?.error?.message || 'Failed to generate PDF',
          res.status,
          json?.error?.code || 'PDF_ERROR',
        );
      }

      const disposition = res.headers.get('Content-Disposition') || '';
      const match = disposition.match(/filename="([^"]+)"/);
      const filename = match?.[1] || 'Resume_CV.pdf';
      const blob = await res.blob();
      return { blob, filename };
    },
  },

  templates: {
    list: () => request<{ templates: TemplateMetadata[] }>('/templates'),
  },

  ai: {
    status: () => request<{ configured: boolean; provider: string | null }>('/ai/status'),
    summary: (data: AiSummaryInput) =>
      request<{ summary: string }>('/ai/summary', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    improveExperience: (data: AiImproveExperienceInput) =>
      request<{ description: string }>('/ai/improve-experience', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    generateBullets: (data: AiGenerateBulletsInput) =>
      request<{ bullets: string[] }>('/ai/generate-bullets', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    suggestSkills: (data: AiSuggestSkillsInput) =>
      request<{ skills: string[] }>('/ai/suggest-skills', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    translate: (data: AiTranslateInput) =>
      request<{ translatedText: string }>('/ai/translate', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
  },
};
