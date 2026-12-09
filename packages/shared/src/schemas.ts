import { z } from 'zod';

export const TEMPLATE_IDS = [
  'classic',
  'modern',
  'minimal',
  'executive',
  'creative',
  'ats',
] as const;

export type TemplateId = (typeof TEMPLATE_IDS)[number];

export const SECTION_KEYS = [
  'summary',
  'experience',
  'education',
  'skills',
  'languages',
  'projects',
  'certifications',
] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

export const RESUME_LANGUAGES = ['en', 'uz'] as const;
export type ResumeLanguage = (typeof RESUME_LANGUAGES)[number];

export const FONT_FAMILIES = ['inter', 'georgia', 'roboto', 'playfair', 'jetbrains'] as const;
export type FontFamily = (typeof FONT_FAMILIES)[number];

export const FONT_SIZES = ['sm', 'md', 'lg'] as const;
export type FontSize = (typeof FONT_SIZES)[number];

export const RESUME_STATUSES = ['DRAFT', 'PUBLISHED'] as const;
export type ResumeStatus = (typeof RESUME_STATUSES)[number];

export const personalInfoSchema = z.object({
  fullName: z.string().max(120).default(''),
  title: z.string().max(120).default(''),
  email: z.string().max(160).default(''),
  phone: z.string().max(50).default(''),
  location: z.string().max(120).default(''),
  website: z.string().max(250).default(''),
  linkedin: z.string().max(250).default(''),
  github: z.string().max(250).default(''),
  photoUrl: z
    .string()
    .max(2000000)
    .refine(
      (val) =>
        val === '' ||
        /^data:image\/(png|jpeg|jpg|webp);base64,[a-z0-9+/=\s]+$/i.test(val) ||
        /^https:\/\/[^\s"'<>]+$/i.test(val),
      { message: 'Photo must be a PNG, JPG, or WebP image or an HTTPS URL' },
    )
    .optional()
    .default(''),
});

export const experienceItemSchema = z.object({
  id: z.string().min(1),
  company: z.string().max(150).default(''),
  position: z.string().max(150).default(''),
  location: z.string().max(120).default(''),
  startDate: z.string().max(40).default(''),
  endDate: z.string().max(40).default(''),
  current: z.boolean().default(false),
  description: z.string().max(3000).default(''),
  bullets: z.array(z.string().max(500)).default([]),
});

export const educationItemSchema = z.object({
  id: z.string().min(1),
  institution: z.string().max(180).default(''),
  degree: z.string().max(150).default(''),
  fieldOfStudy: z.string().max(150).default(''),
  startDate: z.string().max(40).default(''),
  endDate: z.string().max(40).default(''),
  description: z.string().max(2000).default(''),
});

export const skillItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().max(80).default(''),
  level: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).optional(),
});

export const languageItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().max(80).default(''),
  proficiency: z.enum(['basic', 'conversational', 'fluent', 'native']).default('fluent'),
});

export const projectItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().max(150).default(''),
  description: z.string().max(2000).default(''),
  technologies: z.array(z.string().max(60)).default([]),
  url: z.string().max(250).default(''),
});

export const certificationItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().max(180).default(''),
  organization: z.string().max(180).default(''),
  date: z.string().max(40).default(''),
  url: z.string().max(250).default(''),
});

export const resumeContentSchema = z.object({
  personalInfo: personalInfoSchema.default({}),
  summary: z.string().max(3000).default(''),
  experience: z.array(experienceItemSchema).default([]),
  education: z.array(educationItemSchema).default([]),
  skills: z.array(skillItemSchema).default([]),
  languages: z.array(languageItemSchema).default([]),
  projects: z.array(projectItemSchema).default([]),
  certifications: z.array(certificationItemSchema).default([]),
});

export const themeSettingsSchema = z.object({
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).default('#2563eb'),
  fontFamily: z.enum(FONT_FAMILIES).default('inter'),
  fontSize: z.enum(FONT_SIZES).default('md'),
  sectionOrder: z.array(z.enum(SECTION_KEYS)).default([...SECTION_KEYS]),
  hiddenSections: z.array(z.enum(SECTION_KEYS)).default([]),
});

export const createResumeSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(150).default('Untitled Resume'),
  templateId: z.enum(TEMPLATE_IDS).default('modern'),
  language: z.enum(RESUME_LANGUAGES).default('en'),
  status: z.enum(RESUME_STATUSES).default('DRAFT'),
  themeSettings: themeSettingsSchema.optional(),
  content: resumeContentSchema.optional(),
});

export const updateResumeSchema = z.object({
  title: z.string().trim().min(1).max(150).optional(),
  templateId: z.enum(TEMPLATE_IDS).optional(),
  language: z.enum(RESUME_LANGUAGES).optional(),
  status: z.enum(RESUME_STATUSES).optional(),
  themeSettings: themeSettingsSchema.optional(),
  content: resumeContentSchema.optional(),
});

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128)
    .regex(/[A-Za-z]/, 'Password must contain at least one letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  acceptTerms: z.boolean().refine((v) => v === true, {
    message: 'You must accept the terms of service',
  }),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional().default(false),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(16, 'Invalid reset token'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128)
    .regex(/[A-Za-z]/, 'Password must contain at least one letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
});

export const aiSummarySchema = z.object({
  mode: z.enum(['generate', 'improve', 'tone']),
  tone: z.enum(['professional', 'confident', 'concise', 'executive']).optional().default('professional'),
  language: z.enum(RESUME_LANGUAGES).default('en'),
  currentSummary: z.string().max(3000).optional().default(''),
  context: z.object({
    fullName: z.string().max(120).optional(),
    title: z.string().max(120).optional(),
    experience: z
      .array(
        z.object({
          position: z.string().max(150),
          company: z.string().max(150),
          description: z.string().max(1000).optional(),
        }),
      )
      .max(10)
      .optional(),
    skills: z.array(z.string().max(80)).max(30).optional(),
  }),
});

export const aiImproveExperienceSchema = z.object({
  mode: z.enum(['rewrite', 'concise', 'action_verbs']).default('rewrite'),
  language: z.enum(RESUME_LANGUAGES).default('en'),
  position: z.string().max(150).default(''),
  company: z.string().max(150).default(''),
  description: z.string().trim().min(5, 'Please enter some text to improve').max(3000),
});

export const aiGenerateBulletsSchema = z.object({
  language: z.enum(RESUME_LANGUAGES).default('en'),
  position: z.string().trim().min(2, 'Position is required').max(150),
  company: z.string().max(150).default(''),
  description: z.string().trim().min(5, 'Provide a brief description of your work').max(3000),
  count: z.number().int().min(2).max(6).default(4),
});

export const aiSuggestSkillsSchema = z.object({
  language: z.enum(RESUME_LANGUAGES).default('en'),
  title: z.string().trim().min(2, 'Professional title is required').max(120),
  existingSkills: z.array(z.string().max(80)).max(40).default([]),
  experienceSummary: z.string().max(2000).optional().default(''),
});

export const aiTranslateSchema = z.object({
  sourceLanguage: z.enum(RESUME_LANGUAGES),
  targetLanguage: z.enum(RESUME_LANGUAGES),
  text: z.string().trim().min(1, 'Text is required').max(4000),
});

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type ExperienceItem = z.infer<typeof experienceItemSchema>;
export type EducationItem = z.infer<typeof educationItemSchema>;
export type SkillItem = z.infer<typeof skillItemSchema>;
export type LanguageItem = z.infer<typeof languageItemSchema>;
export type ProjectItem = z.infer<typeof projectItemSchema>;
export type CertificationItem = z.infer<typeof certificationItemSchema>;
export type ResumeContent = z.infer<typeof resumeContentSchema>;
export type ThemeSettings = z.infer<typeof themeSettingsSchema>;
export type CreateResumeInput = z.infer<typeof createResumeSchema>;
export type UpdateResumeInput = z.infer<typeof updateResumeSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type AiSummaryInput = z.infer<typeof aiSummarySchema>;
export type AiImproveExperienceInput = z.infer<typeof aiImproveExperienceSchema>;
export type AiGenerateBulletsInput = z.infer<typeof aiGenerateBulletsSchema>;
export type AiSuggestSkillsInput = z.infer<typeof aiSuggestSkillsSchema>;
export type AiTranslateInput = z.infer<typeof aiTranslateSchema>;

export interface UserDTO {
  id: string;
  fullName: string;
  email: string;
  preferredLocale: string;
  createdAt: string;
}

export interface ResumeDTO {
  id: string;
  userId: string;
  title: string;
  status: ResumeStatus;
  templateId: TemplateId;
  language: ResumeLanguage;
  themeSettings: ThemeSettings;
  content: ResumeContent;
  createdAt: string;
  updatedAt: string;
}
