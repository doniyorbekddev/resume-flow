import type { ResumeContent, ThemeSettings } from './schemas';
import { SECTION_KEYS } from './schemas';

export function createEmptyResumeContent(): ResumeContent {
  return {
    personalInfo: {
      fullName: '',
      title: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      github: '',
      photoUrl: '',
    },
    summary: '',
    experience: [],
    education: [],
    skills: [],
    languages: [],
    projects: [],
    certifications: [],
  };
}

export function createDefaultThemeSettings(accentColor = '#2563eb'): ThemeSettings {
  return {
    accentColor,
    fontFamily: 'inter',
    fontSize: 'md',
    sectionOrder: [...SECTION_KEYS],
    hiddenSections: [],
  };
}

/**
 * Showcase sample CV used exclusively for landing page & template gallery previews.
 * Never persisted or presented as user data.
 */
export const SHOWCASE_SAMPLE_CONTENT: ResumeContent = {
  personalInfo: {
    fullName: 'Azizbek Karimov',
    title: 'Senior Full-Stack Engineer',
    email: 'azizbek.karimov@example.com',
    phone: '+998 90 123 45 67',
    location: 'Tashkent, Uzbekistan',
    website: 'azizbek.dev',
    linkedin: 'linkedin.com/in/azizbek-karimov',
    github: 'github.com/azizbek-dev',
    photoUrl: '',
  },
  summary:
    'Product-focused Full-Stack Engineer with 6+ years of experience building scalable SaaS platforms using TypeScript, React, Next.js, Node.js, and PostgreSQL. Proven track record of improving web performance, mentoring engineers, and delivering reliable customer-facing systems.',
  experience: [
    {
      id: 'exp-1',
      company: 'PayFlow Technologies',
      position: 'Senior Software Engineer',
      location: 'Tashkent, Uzbekistan',
      startDate: 'Mar 2022',
      endDate: '',
      current: true,
      description: 'Lead frontend and API architecture for merchant analytics and checkout workflows.',
      bullets: [
        'Reduced p95 API latency by 42% by redesigning PostgreSQL indexes and query batching.',
        'Architected a shared TypeScript design system used across 4 product teams, cutting UI delivery time by 30%.',
        'Mentored 5 mid-level engineers through structured code reviews and architecture RFCs.',
      ],
    },
    {
      id: 'exp-2',
      company: 'CloudBridge Digital',
      position: 'Full-Stack Developer',
      location: 'Remote',
      startDate: 'Jun 2019',
      endDate: 'Feb 2022',
      current: false,
      description: 'Built B2B workflow automation tools and client reporting dashboards.',
      bullets: [
        'Delivered a real-time document builder serving 18,000+ monthly active users.',
        'Automated CI/CD pipelines and integration test suites, reducing production regressions by 55%.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Tashkent University of Information Technologies',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Software Engineering',
      startDate: '2015',
      endDate: '2019',
      description: 'Graduated with Honors. Focus on distributed systems and database design.',
    },
  ],
  skills: [
    { id: 'sk-1', name: 'TypeScript', level: 'expert' },
    { id: 'sk-2', name: 'React & Next.js', level: 'expert' },
    { id: 'sk-3', name: 'Node.js & Express', level: 'expert' },
    { id: 'sk-4', name: 'PostgreSQL & Prisma', level: 'advanced' },
    { id: 'sk-5', name: 'Docker & CI/CD', level: 'advanced' },
    { id: 'sk-6', name: 'System Design', level: 'advanced' },
  ],
  languages: [
    { id: 'lang-1', name: 'Uzbek', proficiency: 'native' },
    { id: 'lang-2', name: 'English', proficiency: 'fluent' },
    { id: 'lang-3', name: 'Russian', proficiency: 'fluent' },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'OpenMetrics Dashboard',
      description: 'Lightweight open-source telemetry dashboard for Node.js microservices.',
      technologies: ['Next.js', 'Tailwind CSS', 'PostgreSQL'],
      url: 'github.com/azizbek-dev/openmetrics',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Developer — Associate',
      organization: 'Amazon Web Services',
      date: '2023',
      url: '',
    },
  ],
};
