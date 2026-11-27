import type { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma';
import { NotFoundError } from '../../utils/errors';
import {
  createEmptyResumeContent,
  createDefaultThemeSettings,
  TEMPLATES,
  type CreateResumeInput,
  type UpdateResumeInput,
  type ResumeContent,
  type ThemeSettings,
  type TemplateId,
  type ResumeLanguage,
} from '@resumeflow/shared';

export async function listUserResumes(userId: string) {
  return prisma.resume.findMany({
    where: { userId },
    orderBy: { updatedAt: 'desc' },
  });
}

export async function getUserResumeById(userId: string, resumeId: string) {
  const resume = await prisma.resume.findFirst({
    where: {
      id: resumeId,
      userId,
    },
  });

  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  return resume;
}

export async function createUserResume(userId: string, input: CreateResumeInput) {
  const tpl = TEMPLATES.find((t) => t.id === input.templateId);
  const defaultTheme = createDefaultThemeSettings(tpl?.defaultAccent ?? '#2563eb');
  const themeSettings = input.themeSettings ?? defaultTheme;
  const content = input.content ?? createEmptyResumeContent();

  // Ensure template row exists if foreign key is checked (graceful fallback if DB wasn't seeded yet)
  if (tpl) {
    await prisma.template.upsert({
      where: { id: tpl.id },
      update: {},
      create: {
        id: tpl.id,
        name: tpl.name,
        tagline: tpl.tagline,
        description: tpl.description,
        category: tpl.category,
        defaultAccent: tpl.defaultAccent,
        atsScore: tpl.atsScore,
      },
    });
  }

  return prisma.resume.create({
    data: {
      userId,
      title: input.title,
      templateId: input.templateId,
      language: input.language,
      status: input.status,
      themeSettings: themeSettings as unknown as Prisma.InputJsonValue,
      content: content as unknown as Prisma.InputJsonValue,
    },
  });
}

export async function updateUserResume(userId: string, resumeId: string, input: UpdateResumeInput) {
  const existing = await getUserResumeById(userId, resumeId);

  if (input.templateId) {
    const tpl = TEMPLATES.find((t) => t.id === input.templateId);
    if (tpl) {
      await prisma.template.upsert({
        where: { id: tpl.id },
        update: {},
        create: {
          id: tpl.id,
          name: tpl.name,
          tagline: tpl.tagline,
          description: tpl.description,
          category: tpl.category,
          defaultAccent: tpl.defaultAccent,
          atsScore: tpl.atsScore,
        },
      });
    }
  }

  return prisma.resume.update({
    where: { id: existing.id },
    data: {
      ...(input.title !== undefined ? { title: input.title } : {}),
      ...(input.templateId !== undefined ? { templateId: input.templateId } : {}),
      ...(input.language !== undefined ? { language: input.language } : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
      ...(input.themeSettings !== undefined
        ? { themeSettings: input.themeSettings as unknown as Prisma.InputJsonValue }
        : {}),
      ...(input.content !== undefined
        ? { content: input.content as unknown as Prisma.InputJsonValue }
        : {}),
    },
  });
}

export async function deleteUserResume(userId: string, resumeId: string) {
  const existing = await getUserResumeById(userId, resumeId);
  await prisma.resume.delete({ where: { id: existing.id } });
  return { deletedId: existing.id };
}

export async function duplicateUserResume(userId: string, resumeId: string) {
  const existing = await getUserResumeById(userId, resumeId);

  return prisma.resume.create({
    data: {
      userId,
      title: `${existing.title} (Copy)`.slice(0, 150),
      status: 'DRAFT',
      templateId: existing.templateId,
      language: existing.language,
      themeSettings: existing.themeSettings as Prisma.InputJsonValue,
      content: existing.content as Prisma.InputJsonValue,
    },
  });
}

export function extractResumeRenderData(resume: {
  templateId: string;
  language: string;
  themeSettings: unknown;
  content: unknown;
}) {
  return {
    templateId: (resume.templateId || 'modern') as TemplateId,
    language: (resume.language === 'uz' ? 'uz' : 'en') as ResumeLanguage,
    themeSettings: resume.themeSettings as ThemeSettings,
    content: resume.content as ResumeContent,
  };
}
