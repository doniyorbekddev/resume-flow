import type { TemplateId, ResumeLanguage, SectionKey } from './schemas';

export interface TemplateMetadata {
  id: TemplateId;
  name: string;
  tagline: string;
  description: string;
  category: 'traditional' | 'modern' | 'minimal' | 'executive' | 'creative' | 'ats';
  defaultAccent: string;
  recommendedFor: string[];
  atsScore: string;
}

export const TEMPLATES: TemplateMetadata[] = [
  {
    id: 'classic',
    name: 'Classic',
    tagline: 'Timeless & authoritative',
    description:
      'Traditional single-column layout with balanced typography, clear horizontal rules, and refined hierarchy.',
    category: 'traditional',
    defaultAccent: '#1e3a5f',
    recommendedFor: ['Finance', 'Law', 'Academia', 'Consulting'],
    atsScore: '98%',
  },
  {
    id: 'modern',
    name: 'Modern',
    tagline: 'Clean two-column precision',
    description:
      'Contemporary two-column design featuring a structured sidebar for contact details, skills, and languages.',
    category: 'modern',
    defaultAccent: '#2563eb',
    recommendedFor: ['Software Engineering', 'Product', 'Startups', 'Marketing'],
    atsScore: '95%',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    tagline: 'Swiss-inspired whitespace',
    description:
      'Ultra-clean minimalist composition with generous whitespace, uppercase micro-headings, and sharp legibility.',
    category: 'minimal',
    defaultAccent: '#18181b',
    recommendedFor: ['Design', 'Architecture', 'Tech Leadership', 'Operations'],
    atsScore: '97%',
  },
  {
    id: 'executive',
    name: 'Executive',
    tagline: 'Commanding senior presence',
    description:
      'Distinguished header banner and structured leadership layout crafted for directors, VPs, and C-suite roles.',
    category: 'executive',
    defaultAccent: '#0f172a',
    recommendedFor: ['Executives', 'Engineering Managers', 'Directors', 'Strategy'],
    atsScore: '96%',
  },
  {
    id: 'creative',
    name: 'Creative',
    tagline: 'Expressive yet structured',
    description:
      'Distinctive left accent stripe, modern pill tags, and refined visual contrast that stands out tastefully.',
    category: 'creative',
    defaultAccent: '#4f46e5',
    recommendedFor: ['UX/UI Design', 'Brand Strategy', 'Creative Direction', 'Frontend'],
    atsScore: '92%',
  },
  {
    id: 'ats',
    name: 'ATS Friendly',
    tagline: 'Built for recruiter parsers',
    description:
      'Pure single-column layout with zero decorative graphics and standard section headers for maximum ATS accuracy.',
    category: 'ats',
    defaultAccent: '#111827',
    recommendedFor: ['Enterprise', 'Big Tech', 'Healthcare', 'High-Volume Applications'],
    atsScore: '100%',
  },
];

export const RESUME_SECTION_LABELS: Record<ResumeLanguage, Record<SectionKey, string>> = {
  en: {
    summary: 'Professional Summary',
    experience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    languages: 'Languages',
    projects: 'Projects',
    certifications: 'Certifications',
  },
  uz: {
    summary: 'Kasbiy xulosa',
    experience: 'Ish tajribasi',
    education: "Ta'lim",
    skills: "Ko'nikmalar",
    languages: 'Tillar',
    projects: 'Loyihalar',
    certifications: 'Sertifikatlar',
  },
};

export const RESUME_PRESENT_LABEL: Record<ResumeLanguage, string> = {
  en: 'Present',
  uz: 'Hozirgacha',
};

export const PROFICIENCY_LABELS: Record<
  ResumeLanguage,
  Record<'basic' | 'conversational' | 'fluent' | 'native', string>
> = {
  en: {
    basic: 'Basic',
    conversational: 'Conversational',
    fluent: 'Fluent',
    native: 'Native',
  },
  uz: {
    basic: "Boshlang'ich",
    conversational: 'So‘zlashuv darajasi',
    fluent: 'Erkin',
    native: 'Ona tili',
  },
};

export const ACCENT_COLORS = [
  { name: 'Indigo', value: '#4f46e5' },
  { name: 'Royal Blue', value: '#2563eb' },
  { name: 'Navy', value: '#1e3a5f' },
  { name: 'Slate', value: '#0f172a' },
  { name: 'Emerald', value: '#059669' },
  { name: 'Teal', value: '#0d9488' },
  { name: 'Burgundy', value: '#9f1239' },
  { name: 'Charcoal', value: '#27272a' },
];
