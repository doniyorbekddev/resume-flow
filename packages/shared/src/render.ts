/**
 * Single source of truth for CV template rendering.
 *
 * The same markup + CSS is used by:
 *  - the frontend live preview / thumbnails (mounted inside a Shadow DOM, mode = 'preview')
 *  - the backend Puppeteer PDF export (full HTML document, mode = 'pdf')
 *
 * All user-provided values are HTML-escaped; URLs and photo sources are sanitized.
 */
import {
  SECTION_KEYS,
  type ResumeContent,
  type ThemeSettings,
  type TemplateId,
  type ResumeLanguage,
  type SectionKey,
  type FontFamily,
  type FontSize,
} from './schemas';
import { RESUME_SECTION_LABELS, RESUME_PRESENT_LABEL, PROFICIENCY_LABELS } from './templates';
import { createDefaultThemeSettings, createEmptyResumeContent } from './defaults';

export type RenderMode = 'preview' | 'pdf';

export interface RenderParams {
  templateId: TemplateId;
  language: ResumeLanguage;
  themeSettings: ThemeSettings;
  content: ResumeContent;
}

/** A4 at 96 CSS px per inch. */
export const A4_WIDTH_PX = 794;
export const A4_HEIGHT_PX = 1123;

export const FONT_STACKS: Record<FontFamily, string> = {
  inter: '"Inter Variable", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif',
  georgia: 'Georgia, "Times New Roman", "Liberation Serif", serif',
  roboto: '"Roboto Variable", Roboto, -apple-system, "Segoe UI", Arial, sans-serif',
  playfair: '"Playfair Display Variable", "Playfair Display", Georgia, serif',
  jetbrains: '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, Menlo, monospace',
};

/** Self-hosted (fontsource) package that provides each font family; null = system font. */
export const FONT_PACKAGES: Record<FontFamily, string | null> = {
  inter: '@fontsource-variable/inter',
  georgia: null,
  roboto: '@fontsource-variable/roboto',
  playfair: '@fontsource-variable/playfair-display',
  jetbrains: '@fontsource-variable/jetbrains-mono',
};

const BASE_FONT_SIZES: Record<FontSize, string> = {
  sm: '12px',
  md: '13.2px',
  lg: '14.5px',
};

const SINGLE_COLUMN_TEMPLATES = new Set<TemplateId>(['classic', 'minimal', 'ats']);

export function escapeHtml(value: string | undefined | null): string {
  if (!value) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function multiline(value: string): string {
  return escapeHtml(value).replace(/\n/g, '<br/>');
}

export function sanitizeUrl(url: string | undefined | null): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|mailto:)/i.test(trimmed)) return trimmed;
  // Anything else (including javascript:, data:) is treated as a bare host/path.
  return `https://${trimmed.replace(/^[a-z][a-z0-9+.-]*:/i, '')}`;
}

export const PHOTO_DATA_URL_PATTERN = /^data:image\/(png|jpeg|jpg|webp);base64,[a-z0-9+/=\s]+$/i;

export function sanitizePhotoUrl(url: string | undefined | null): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (PHOTO_DATA_URL_PATTERN.test(trimmed)) return trimmed;
  if (/^https:\/\/[^\s"'<>]+$/i.test(trimmed)) return trimmed;
  return '';
}

const hasText = (v: string | undefined | null) => Boolean(v && v.trim());

/**
 * Fills missing fields with defaults and drops entries that are completely empty
 * (e.g. a freshly added experience block the user has not typed into yet).
 */
export function normalizeResumeForRender(params: RenderParams): RenderParams {
  const empty = createEmptyResumeContent();
  const raw = (params.content ?? {}) as Partial<ResumeContent>;
  const theme = { ...createDefaultThemeSettings(), ...(params.themeSettings ?? {}) } as ThemeSettings;

  const content: ResumeContent = {
    personalInfo: { ...empty.personalInfo, ...(raw.personalInfo ?? {}) },
    summary: raw.summary ?? '',
    experience: (raw.experience ?? [])
      .map((e) => ({ ...e, bullets: (e.bullets ?? []).filter(hasText) }))
      .filter((e) => hasText(e.position) || hasText(e.company) || hasText(e.description) || e.bullets.length > 0),
    education: (raw.education ?? []).filter(
      (e) => hasText(e.institution) || hasText(e.degree) || hasText(e.fieldOfStudy) || hasText(e.description),
    ),
    skills: (raw.skills ?? []).filter((s) => hasText(s.name)),
    languages: (raw.languages ?? []).filter((l) => hasText(l.name)),
    projects: (raw.projects ?? [])
      .map((p) => ({ ...p, technologies: (p.technologies ?? []).filter(hasText) }))
      .filter((p) => hasText(p.name) || hasText(p.description) || hasText(p.url)),
    certifications: (raw.certifications ?? []).filter((c) => hasText(c.name) || hasText(c.organization)),
  };

  return {
    templateId: params.templateId,
    language: params.language === 'uz' ? 'uz' : 'en',
    themeSettings: theme,
    content,
  };
}

export function hasSectionContent(content: ResumeContent, section: SectionKey): boolean {
  switch (section) {
    case 'summary':
      return hasText(content.summary);
    case 'experience':
      return content.experience.length > 0;
    case 'education':
      return content.education.length > 0;
    case 'skills':
      return content.skills.length > 0;
    case 'languages':
      return content.languages.length > 0;
    case 'projects':
      return content.projects.length > 0;
    case 'certifications':
      return content.certifications.length > 0;
    default:
      return false;
  }
}

export function getVisibleSections(content: ResumeContent, theme: ThemeSettings): SectionKey[] {
  const hidden = new Set(theme.hiddenSections ?? []);
  const order = theme.sectionOrder?.length ? theme.sectionOrder : [...SECTION_KEYS];
  const seen = new Set<SectionKey>();
  const ordered: SectionKey[] = [];
  for (const key of [...order, ...SECTION_KEYS]) {
    if (!seen.has(key)) {
      seen.add(key);
      ordered.push(key);
    }
  }
  return ordered.filter((key) => !hidden.has(key) && hasSectionContent(content, key));
}

function contactItems(content: ResumeContent): string[] {
  const p = content.personalInfo;
  const items: string[] = [];
  if (hasText(p.email)) {
    items.push(`<a href="mailto:${escapeHtml(p.email.trim())}">${escapeHtml(p.email)}</a>`);
  }
  if (hasText(p.phone)) items.push(`<span>${escapeHtml(p.phone)}</span>`);
  if (hasText(p.location)) items.push(`<span>${escapeHtml(p.location)}</span>`);
  for (const link of [p.website, p.linkedin, p.github]) {
    if (hasText(link)) items.push(`<a href="${escapeHtml(sanitizeUrl(link))}">${escapeHtml(link)}</a>`);
  }
  return items;
}

function renderContactLine(content: ResumeContent, separator = '·'): string {
  return contactItems(content).join(`<span class="sep">${escapeHtml(separator)}</span>`);
}

function renderSectionBody(section: SectionKey, content: ResumeContent, lang: ResumeLanguage, templateId: TemplateId) {
  const presentLabel = RESUME_PRESENT_LABEL[lang] ?? RESUME_PRESENT_LABEL.en;
  const profLabels = PROFICIENCY_LABELS[lang] ?? PROFICIENCY_LABELS.en;

  switch (section) {
    case 'summary':
      return `<p class="summary-text">${multiline(content.summary)}</p>`;

    case 'experience':
      return content.experience
        .map((exp) => {
          const dateRange = [exp.startDate, exp.current ? presentLabel : exp.endDate].filter(hasText).join(' – ');
          const subtitle = [exp.company, exp.location].filter(hasText).map(escapeHtml).join(' · ');
          return `
            <div class="entry">
              <div class="entry-header">
                <div class="entry-title-group">
                  ${hasText(exp.position) ? `<div class="entry-title">${escapeHtml(exp.position)}</div>` : ''}
                  ${subtitle ? `<div class="entry-subtitle">${subtitle}</div>` : ''}
                </div>
                ${dateRange ? `<div class="entry-date">${escapeHtml(dateRange)}</div>` : ''}
              </div>
              ${hasText(exp.description) ? `<p class="entry-desc">${multiline(exp.description)}</p>` : ''}
              ${exp.bullets.length ? `<ul class="bullet-list">${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
            </div>`;
        })
        .join('');

    case 'education':
      return content.education
        .map((edu) => {
          const dateRange = [edu.startDate, edu.endDate].filter(hasText).join(' – ');
          const degreeLine = [edu.degree, edu.fieldOfStudy].filter(hasText).join(', ');
          return `
            <div class="entry">
              <div class="entry-header">
                <div class="entry-title-group">
                  ${hasText(edu.institution) ? `<div class="entry-title">${escapeHtml(edu.institution)}</div>` : ''}
                  ${degreeLine ? `<div class="entry-subtitle">${escapeHtml(degreeLine)}</div>` : ''}
                </div>
                ${dateRange ? `<div class="entry-date">${escapeHtml(dateRange)}</div>` : ''}
              </div>
              ${hasText(edu.description) ? `<p class="entry-desc">${multiline(edu.description)}</p>` : ''}
            </div>`;
        })
        .join('');

    case 'skills':
      if (templateId === 'ats' || templateId === 'classic') {
        return `<p class="skills-inline">${content.skills.map((s) => escapeHtml(s.name)).join(' · ')}</p>`;
      }
      return `<div class="skills-grid">${content.skills
        .map(
          (s) =>
            `<span class="skill-chip">${escapeHtml(s.name)}${s.level ? `<span class="skill-level"> · ${escapeHtml(s.level)}</span>` : ''}</span>`,
        )
        .join('')}</div>`;

    case 'languages':
      return `<div class="lang-list">${content.languages
        .map(
          (l) => `
            <div class="lang-item">
              <span class="lang-name">${escapeHtml(l.name)}</span>
              <span class="lang-level">${escapeHtml(profLabels[l.proficiency] ?? l.proficiency)}</span>
            </div>`,
        )
        .join('')}</div>`;

    case 'projects':
      return content.projects
        .map(
          (proj) => `
            <div class="entry">
              <div class="entry-header">
                <div class="entry-title-group">
                  ${hasText(proj.name) ? `<div class="entry-title">${escapeHtml(proj.name)}</div>` : ''}
                  ${hasText(proj.url) ? `<div class="entry-link"><a href="${escapeHtml(sanitizeUrl(proj.url))}">${escapeHtml(proj.url)}</a></div>` : ''}
                </div>
              </div>
              ${hasText(proj.description) ? `<p class="entry-desc">${multiline(proj.description)}</p>` : ''}
              ${proj.technologies.length ? `<div class="tech-list">${proj.technologies.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}</div>` : ''}
            </div>`,
        )
        .join('');

    case 'certifications':
      return content.certifications
        .map((cert) => {
          const sub = [
            hasText(cert.organization) ? escapeHtml(cert.organization) : '',
            hasText(cert.url) ? `<a href="${escapeHtml(sanitizeUrl(cert.url))}">${escapeHtml(cert.url)}</a>` : '',
          ]
            .filter(Boolean)
            .join(' · ');
          return `
            <div class="entry compact">
              <div class="entry-header">
                <div class="entry-title-group">
                  ${hasText(cert.name) ? `<div class="entry-title">${escapeHtml(cert.name)}</div>` : ''}
                  ${sub ? `<div class="entry-subtitle">${sub}</div>` : ''}
                </div>
                ${hasText(cert.date) ? `<div class="entry-date">${escapeHtml(cert.date)}</div>` : ''}
              </div>
            </div>`;
        })
        .join('');
  }
}

function renderBody(params: RenderParams): string {
  const { templateId, language, themeSettings, content } = params;
  const labels = RESUME_SECTION_LABELS[language] ?? RESUME_SECTION_LABELS.en;
  const visible = getVisibleSections(content, themeSettings);
  const p = content.personalInfo;
  const photo = sanitizePhotoUrl(p.photoUrl);
  const name = escapeHtml(hasText(p.fullName) ? p.fullName : 'Your Name');
  const title = hasText(p.title) ? `<div class="role">${escapeHtml(p.title)}</div>` : '';
  const avatar = photo ? `<img class="avatar" src="${escapeHtml(photo)}" alt="" />` : '';

  const section = (key: SectionKey) => `
    <section class="cv-section section-${key}">
      <h2 class="section-heading">${escapeHtml(labels[key])}</h2>
      <div class="section-body">${renderSectionBody(key, content, language, templateId)}</div>
    </section>`;

  if (templateId === 'modern') {
    const sidebarKeys = new Set<SectionKey>(['skills', 'languages', 'certifications']);
    const contacts = contactItems(content);
    return `
      <div class="page tpl-modern">
        <aside class="modern-sidebar">
          ${avatar}
          <h1 class="name">${name}</h1>
          ${title}
          ${contacts.length ? `<div class="sidebar-contact">${contacts.map((c) => `<div>${c}</div>`).join('')}</div>` : ''}
          ${visible.filter((s) => sidebarKeys.has(s)).map(section).join('')}
        </aside>
        <main class="modern-main">
          ${visible.filter((s) => !sidebarKeys.has(s)).map(section).join('')}
        </main>
      </div>`;
  }

  if (templateId === 'executive') {
    return `
      <div class="page tpl-executive">
        <header class="exec-header">
          ${avatar}
          <div class="header-text">
            <h1 class="name">${name}</h1>
            ${title}
            <div class="contact-line">${renderContactLine(content, '|')}</div>
          </div>
        </header>
        <div class="exec-body">${visible.map(section).join('')}</div>
      </div>`;
  }

  if (templateId === 'creative') {
    return `
      <div class="page tpl-creative">
        <div class="creative-rail"></div>
        <div class="creative-content">
          <header class="creative-header">
            <div class="header-text">
              <h1 class="name">${name}</h1>
              ${title}
              <div class="contact-line">${renderContactLine(content)}</div>
            </div>
            ${avatar}
          </header>
          ${visible.map(section).join('')}
        </div>
      </div>`;
  }

  // classic, minimal, ats (single column)
  return `
    <div class="page single tpl-${templateId}">
      <header class="single-header">
        ${templateId === 'ats' ? '' : avatar}
        <div class="header-text">
          <h1 class="name">${name}</h1>
          ${title}
          <div class="contact-line">${renderContactLine(content)}</div>
        </div>
      </header>
      <div class="single-body">${visible.map(section).join('')}</div>
    </div>`;
}

function buildCss(params: RenderParams, mode: RenderMode): string {
  const { templateId, themeSettings } = params;
  const accent = /^#[0-9a-f]{6}$/i.test(themeSettings.accentColor) ? themeSettings.accentColor : '#2563eb';
  const font = FONT_STACKS[themeSettings.fontFamily] ?? FONT_STACKS.inter;
  const size = BASE_FONT_SIZES[themeSettings.fontSize] ?? BASE_FONT_SIZES.md;
  const single = SINGLE_COLUMN_TEMPLATES.has(templateId);
  const d = '.rf-doc';

  const pdfCss =
    mode !== 'pdf'
      ? ''
      : single
        ? `
    @page { size: A4; margin: 14mm 15mm; }
    html, body { margin: 0; padding: 0; background: #fff; }
    ${d} .page.single { width: auto; }`
        : `
    @page { size: A4; margin: 12mm 0; }
    @page :first { margin-top: 0; }
    html, body { margin: 0; padding: 0; }
    ${
      templateId === 'modern'
        ? `html { background: linear-gradient(to right, #f8fafc 0, #f8fafc calc(31% - 1px), #e2e8f0 calc(31% - 1px), #e2e8f0 31%, #ffffff 31%); }`
        : templateId === 'creative'
          ? `html { background: linear-gradient(to right, ${accent} 0, ${accent} 10mm, #ffffff 10mm); }`
          : 'html { background: #fff; }'
    }
    ${d} .page { background: transparent; }`;

  const previewCss =
    mode !== 'preview'
      ? ''
      : `
    ${d} .page { min-height: 297mm; }
    ${d} .page.single { padding: 14mm 15mm; }`;

  return `
    ${d} {
      font-family: ${font};
      font-size: ${size};
      line-height: 1.5;
      color: #18181b;
      background: #fff;
      text-align: left;
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }
    ${d}, ${d} *, ${d} *::before, ${d} *::after {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    ${d} h1, ${d} h2, ${d} p, ${d} ul { margin: 0; }
    ${d} a { color: inherit; text-decoration: none; }
    ${d} .page { width: 210mm; background: #fff; overflow-wrap: anywhere; word-break: normal; }
    ${d} .avatar { width: 68px; height: 68px; border-radius: 9999px; object-fit: cover; flex-shrink: 0; display: block; }
    ${d} .sep { margin: 0 6px; opacity: 0.6; }
    ${d} .cv-section { margin-bottom: 16px; }
    ${d} .section-heading {
      font-size: 0.85em; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em;
      color: ${accent}; margin-bottom: 8px; break-after: avoid; page-break-after: avoid;
    }
    ${d} .entry { margin-bottom: 11px; break-inside: avoid; page-break-inside: avoid; }
    ${d} .entry.compact { margin-bottom: 7px; }
    ${d} .entry-header { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    ${d} .entry-title-group { min-width: 0; }
    ${d} .entry-title { font-weight: 600; color: #0f172a; font-size: 1.02em; }
    ${d} .entry-subtitle { color: #475569; font-size: 0.94em; }
    ${d} .entry-date { color: #64748b; font-size: 0.88em; white-space: nowrap; flex-shrink: 0; }
    ${d} .entry-desc { margin-top: 4px; color: #334155; }
    ${d} .entry-link { font-size: 0.86em; color: ${accent}; }
    ${d} .bullet-list { margin-top: 4px; padding-left: 16px; color: #334155; }
    ${d} .bullet-list li { margin-bottom: 2.5px; }
    ${d} .summary-text { color: #334155; }
    ${d} .skills-grid { display: flex; flex-wrap: wrap; gap: 6px; }
    ${d} .skill-chip { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #f1f5f9; color: #0f172a; font-size: 0.88em; font-weight: 500; }
    ${d} .skill-level { color: #64748b; font-weight: 400; text-transform: capitalize; }
    ${d} .skills-inline { color: #1e293b; }
    ${d} .lang-list { display: flex; flex-wrap: wrap; gap: 6px 20px; }
    ${d} .lang-item { display: flex; gap: 6px; align-items: baseline; }
    ${d} .lang-name { font-weight: 600; color: #0f172a; }
    ${d} .lang-level { color: #64748b; font-size: 0.9em; }
    ${d} .tech-list { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 5px; }
    ${d} .tech-tag { font-size: 0.8em; padding: 1px 6px; border-radius: 3px; border: 1px solid #cbd5e1; color: #475569; }
    ${d} .header-text { min-width: 0; }

    /* CLASSIC */
    ${d} .tpl-classic .single-header { text-align: center; border-bottom: 2px solid ${accent}; padding-bottom: 12px; margin-bottom: 16px; }
    ${d} .tpl-classic .avatar { margin: 0 auto 8px; }
    ${d} .tpl-classic .name { font-size: 2em; font-weight: 700; color: #0f172a; letter-spacing: -0.01em; line-height: 1.2; }
    ${d} .tpl-classic .role { font-size: 1.05em; color: ${accent}; margin-top: 2px; font-weight: 500; }
    ${d} .tpl-classic .contact-line { margin-top: 6px; font-size: 0.88em; color: #475569; }
    ${d} .tpl-classic .section-heading { border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }

    /* MINIMAL */
    ${d} .tpl-minimal .single-header { display: flex; align-items: center; gap: 16px; margin-bottom: 22px; }
    ${d} .tpl-minimal .name { font-size: 2.1em; font-weight: 600; letter-spacing: -0.03em; color: #09090b; line-height: 1.15; }
    ${d} .tpl-minimal .role { font-size: 1em; color: #52525b; margin-top: 2px; }
    ${d} .tpl-minimal .contact-line { margin-top: 8px; font-size: 0.86em; color: #71717a; }
    ${d} .tpl-minimal .section-heading { font-size: 0.78em; letter-spacing: 0.14em; color: #71717a; border-bottom: 1px solid #f4f4f5; padding-bottom: 5px; margin-bottom: 10px; }

    /* ATS */
    ${d} .tpl-ats .single-header { margin-bottom: 14px; border-bottom: 1px solid #111827; padding-bottom: 10px; }
    ${d} .tpl-ats .name { font-size: 1.85em; font-weight: 700; color: #111827; line-height: 1.2; }
    ${d} .tpl-ats .role { font-size: 1em; color: #1f2937; margin-top: 2px; }
    ${d} .tpl-ats .contact-line { margin-top: 5px; font-size: 0.88em; color: #374151; }
    ${d} .tpl-ats .section-heading { color: #111827; border-bottom: 1px solid #9ca3af; padding-bottom: 3px; }

    /* MODERN */
    ${d} .tpl-modern { display: grid; grid-template-columns: 31% 69%; }
    ${d} .modern-sidebar { background: #f8fafc; border-right: 1px solid #e2e8f0; padding: 18mm 8mm 16mm 10mm; min-width: 0; }
    ${d} .modern-sidebar .avatar { margin-bottom: 12px; border: 2px solid ${accent}; }
    ${d} .modern-sidebar .name { font-size: 1.55em; font-weight: 700; line-height: 1.2; color: #0f172a; }
    ${d} .modern-sidebar .role { font-size: 0.94em; color: ${accent}; font-weight: 600; margin-top: 4px; }
    ${d} .sidebar-contact { margin: 14px 0 18px; padding-bottom: 14px; border-bottom: 1px solid #e2e8f0; font-size: 0.84em; color: #475569; display: flex; flex-direction: column; gap: 4px; }
    ${d} .modern-sidebar .lang-list { flex-direction: column; gap: 5px; }
    ${d} .modern-sidebar .lang-item { justify-content: space-between; }
    ${d} .modern-main { padding: 18mm 13mm 16mm 10mm; min-width: 0; }
    ${d} .modern-main .section-heading { border-bottom: 2px solid ${accent}; padding-bottom: 4px; }

    /* EXECUTIVE */
    ${d} .exec-header { background: ${accent}; color: #ffffff; padding: 16mm 16mm 13mm; display: flex; align-items: center; gap: 16px; }
    ${d} .exec-header .avatar { border: 2px solid rgba(255,255,255,0.4); }
    ${d} .exec-header .name { font-size: 2em; font-weight: 700; letter-spacing: -0.01em; line-height: 1.2; }
    ${d} .exec-header .role { font-size: 1.05em; opacity: 0.9; margin-top: 2px; }
    ${d} .exec-header .contact-line { margin-top: 8px; font-size: 0.86em; opacity: 0.88; }
    ${d} .exec-body { padding: 12mm 16mm 14mm; }
    ${d} .tpl-executive .section-heading { border-bottom: 1.5px solid #cbd5e1; padding-bottom: 4px; }

    /* CREATIVE */
    ${d} .tpl-creative { display: grid; grid-template-columns: 10mm 1fr; }
    ${d} .creative-rail { background: ${accent}; }
    ${d} .creative-content { padding: 15mm 15mm 14mm 13mm; min-width: 0; }
    ${d} .creative-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-bottom: 14px; margin-bottom: 18px; border-bottom: 2px solid #f1f5f9; }
    ${d} .tpl-creative .name { font-size: 2.1em; font-weight: 800; color: #0f172a; letter-spacing: -0.02em; line-height: 1.15; }
    ${d} .tpl-creative .role { font-size: 1.05em; color: ${accent}; font-weight: 600; margin-top: 2px; }
    ${d} .tpl-creative .contact-line { margin-top: 7px; font-size: 0.86em; color: #475569; }
    ${d} .tpl-creative .skill-chip { background: ${accent}14; color: ${accent}; border: 1px solid ${accent}33; border-radius: 9999px; padding: 2px 10px; }
    ${pdfCss}
    ${previewCss}
  `;
}

/** Markup + scoped CSS for embedding (Shadow DOM preview). */
export function renderResumeFragment(params: RenderParams, mode: RenderMode = 'preview'): { css: string; html: string } {
  const normalized = normalizeResumeForRender(params);
  return {
    css: buildCss(normalized, mode),
    html: `<div class="rf-doc rf-${mode}">${renderBody(normalized)}</div>`,
  };
}

/** Full standalone HTML document used for PDF export. `fontCss` may contain inlined @font-face rules. */
export function renderResumeHtml(params: RenderParams, options: { fontCss?: string } = {}): string {
  const normalized = normalizeResumeForRender(params);
  const { css, html } = renderResumeFragment(normalized, 'pdf');
  const title = hasText(normalized.content.personalInfo.fullName) ? normalized.content.personalInfo.fullName : 'Resume';
  return `<!DOCTYPE html>
<html lang="${escapeHtml(normalized.language)}">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(title)}</title>
<style>${options.fontCss ?? ''}</style>
<style>${css}</style>
</head>
<body>${html}</body>
</html>`;
}
