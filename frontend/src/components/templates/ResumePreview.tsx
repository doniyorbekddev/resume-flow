'use client';

import React from 'react';
import {
  RESUME_SECTION_LABELS,
  RESUME_PRESENT_LABEL,
  PROFICIENCY_LABELS,
  SECTION_KEYS,
  type ResumeContent,
  type ThemeSettings,
  type TemplateId,
  type ResumeLanguage,
  type SectionKey,
} from '@resumeflow/shared';

interface ResumePreviewProps {
  templateId: TemplateId;
  language: ResumeLanguage;
  themeSettings: ThemeSettings;
  content: ResumeContent;
  className?: string;
}

const FONT_STACKS: Record<ThemeSettings['fontFamily'], string> = {
  inter: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  georgia: 'Georgia, "Times New Roman", serif',
  roboto: 'Roboto, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  playfair: '"Playfair Display", Georgia, serif',
  jetbrains: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
};

const FONT_SIZES: Record<ThemeSettings['fontSize'], string> = {
  sm: '12px',
  md: '13.2px',
  lg: '14.5px',
};

function hasSectionContent(content: ResumeContent, section: SectionKey): boolean {
  switch (section) {
    case 'summary':
      return Boolean(content.summary?.trim());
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

function getVisibleSections(content: ResumeContent, theme: ThemeSettings): SectionKey[] {
  const hidden = new Set(theme.hiddenSections ?? []);
  const order = theme.sectionOrder?.length ? theme.sectionOrder : [...SECTION_KEYS];
  const seen = new Set<SectionKey>();
  const ordered: SectionKey[] = [];

  for (const key of order) {
    if (!seen.has(key)) {
      seen.add(key);
      ordered.push(key);
    }
  }
  for (const key of SECTION_KEYS) {
    if (!seen.has(key)) ordered.push(key);
  }
  return ordered.filter((key) => !hidden.has(key) && hasSectionContent(content, key));
}

function ContactRow({
  content,
  separator = ' · ',
  className = '',
}: {
  content: ResumeContent;
  separator?: string;
  className?: string;
}) {
  const p = content.personalInfo;
  const items = [p.email, p.phone, p.location, p.website, p.linkedin, p.github].filter(Boolean);
  if (items.length === 0) return null;

  return (
    <div className={className}>
      {items.map((item, idx) => (
        <React.Fragment key={`${item}-${idx}`}>
          {idx > 0 && <span className="opacity-60">{separator}</span>}
          <span>{item}</span>
        </React.Fragment>
      ))}
    </div>
  );
}

function SectionContent({
  section,
  content,
  language,
  templateId,
  accent,
}: {
  section: SectionKey;
  content: ResumeContent;
  language: ResumeLanguage;
  templateId: TemplateId;
  accent: string;
}) {
  const presentLabel = RESUME_PRESENT_LABEL[language] ?? 'Present';
  const profLabels = PROFICIENCY_LABELS[language] ?? PROFICIENCY_LABELS.en;

  switch (section) {
    case 'summary':
      return <p className="whitespace-pre-line text-slate-700 leading-relaxed">{content.summary}</p>;

    case 'experience':
      return (
        <div className="space-y-3">
          {content.experience.map((exp) => {
            const dates = [exp.startDate, exp.current ? presentLabel : exp.endDate]
              .filter(Boolean)
              .join(' – ');
            const bullets = (exp.bullets ?? []).filter((b) => b.trim());
            return (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <div className="font-semibold text-slate-900">{exp.position || 'Position'}</div>
                    <div className="text-[0.94em] text-slate-600">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ''}
                    </div>
                  </div>
                  {dates && <div className="shrink-0 text-[0.86em] text-slate-500">{dates}</div>}
                </div>
                {exp.description && (
                  <p className="mt-1 whitespace-pre-line text-slate-700">{exp.description}</p>
                )}
                {bullets.length > 0 && (
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                    {bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      );

    case 'education':
      return (
        <div className="space-y-2.5">
          {content.education.map((edu) => {
            const dates = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
            const degreeLine = [edu.degree, edu.fieldOfStudy].filter(Boolean).join(', ');
            return (
              <div key={edu.id} className="break-inside-avoid">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <div className="font-semibold text-slate-900">{edu.institution}</div>
                    {degreeLine && <div className="text-[0.94em] text-slate-600">{degreeLine}</div>}
                  </div>
                  {dates && <div className="shrink-0 text-[0.86em] text-slate-500">{dates}</div>}
                </div>
                {edu.description && (
                  <p className="mt-1 whitespace-pre-line text-slate-700">{edu.description}</p>
                )}
              </div>
            );
          })}
        </div>
      );

    case 'skills': {
      const valid = content.skills.filter((s) => s.name.trim());
      if (templateId === 'ats' || templateId === 'classic') {
        return <p className="text-slate-800">{valid.map((s) => s.name).join(' · ')}</p>;
      }
      return (
        <div className="flex flex-wrap gap-1.5">
          {valid.map((s) => (
            <span
              key={s.id}
              className="inline-block text-[0.86em] font-medium"
              style={
                templateId === 'creative'
                  ? {
                      backgroundColor: `${accent}14`,
                      color: accent,
                      border: `1px solid ${accent}33`,
                      borderRadius: '9999px',
                      padding: '2px 10px',
                    }
                  : {
                      backgroundColor: '#f1f5f9',
                      color: '#0f172a',
                      borderRadius: '4px',
                      padding: '2px 8px',
                    }
              }
            >
              {s.name}
              {s.level && <span className="ml-1 font-normal capitalize text-slate-500">· {s.level}</span>}
            </span>
          ))}
        </div>
      );
    }

    case 'languages':
      return (
        <div className={templateId === 'modern' ? 'space-y-1.5' : 'flex flex-wrap gap-x-5 gap-y-1.5'}>
          {content.languages
            .filter((l) => l.name.trim())
            .map((l) => (
              <div
                key={l.id}
                className={
                  templateId === 'modern'
                    ? 'flex items-baseline justify-between gap-2'
                    : 'flex items-baseline gap-1.5'
                }
              >
                <span className="font-semibold text-slate-900">{l.name}</span>
                <span className="text-[0.88em] text-slate-500">
                  {profLabels[l.proficiency] ?? l.proficiency}
                </span>
              </div>
            ))}
        </div>
      );

    case 'projects':
      return (
        <div className="space-y-2.5">
          {content.projects.map((proj) => (
            <div key={proj.id} className="break-inside-avoid">
              <div className="flex items-baseline justify-between gap-3">
                <div className="font-semibold text-slate-900">{proj.name}</div>
                {proj.url && (
                  <div className="text-[0.85em]" style={{ color: accent }}>
                    {proj.url}
                  </div>
                )}
              </div>
              {proj.description && (
                <p className="mt-1 whitespace-pre-line text-slate-700">{proj.description}</p>
              )}
              {proj.technologies.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {proj.technologies.filter(Boolean).map((t, i) => (
                    <span
                      key={i}
                      className="rounded border border-slate-300 px-1.5 py-0.5 text-[0.78em] text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      );

    case 'certifications':
      return (
        <div className="space-y-1.5">
          {content.certifications.map((cert) => (
            <div key={cert.id} className="flex items-baseline justify-between gap-3">
              <div>
                <div className="font-semibold text-slate-900">{cert.name}</div>
                <div className="text-[0.9em] text-slate-600">
                  {cert.organization}
                  {cert.url ? ` · ${cert.url}` : ''}
                </div>
              </div>
              {cert.date && <div className="shrink-0 text-[0.85em] text-slate-500">{cert.date}</div>}
            </div>
          ))}
        </div>
      );
  }
}

export function ResumePreview({
  templateId,
  language,
  themeSettings,
  content,
  className = '',
}: ResumePreviewProps) {
  const accent = themeSettings.accentColor || '#2563eb';
  const labels = RESUME_SECTION_LABELS[language] ?? RESUME_SECTION_LABELS.en;
  const visibleSections = getVisibleSections(content, themeSettings);
  const p = content.personalInfo;

  const baseStyle: React.CSSProperties = {
    width: '794px',
    minHeight: '1123px',
    fontFamily: FONT_STACKS[themeSettings.fontFamily] || FONT_STACKS.inter,
    fontSize: FONT_SIZES[themeSettings.fontSize] || FONT_SIZES.md,
    lineHeight: 1.5,
    backgroundColor: '#ffffff',
    color: '#18181b',
  };

  const renderSection = (key: SectionKey, variant: TemplateId) => {
    const headingClass =
      variant === 'minimal'
        ? 'mb-2.5 border-b border-zinc-100 pb-1 text-[0.78em] font-semibold uppercase tracking-[0.14em] text-zinc-500'
        : variant === 'ats'
        ? 'mb-2 border-b border-gray-400 pb-0.5 text-[0.86em] font-bold uppercase tracking-wider text-gray-900'
        : variant === 'classic'
        ? 'mb-2 border-b border-slate-200 pb-1 text-[0.86em] font-bold uppercase tracking-wider'
        : variant === 'modern'
        ? 'mb-2.5 border-b-2 pb-1 text-[0.84em] font-bold uppercase tracking-wider'
        : variant === 'executive'
        ? 'mb-2.5 border-b border-slate-300 pb-1 text-[0.85em] font-bold uppercase tracking-wider'
        : 'mb-2 text-[0.85em] font-bold uppercase tracking-wider';

    return (
      <section key={key} className="mb-4">
        <h2
          className={headingClass}
          style={
            variant === 'minimal' || variant === 'ats'
              ? undefined
              : {
                  color: accent,
                  ...(variant === 'modern' ? { borderColor: accent } : {}),
                }
          }
        >
          {labels[key]}
        </h2>
        <SectionContent
          section={key}
          content={content}
          language={language}
          templateId={variant}
          accent={accent}
        />
      </section>
    );
  };

  if (templateId === 'modern') {
    const sidebarKeys = new Set<SectionKey>(['skills', 'languages', 'certifications']);
    const sidebarSections = visibleSections.filter((s) => sidebarKeys.has(s));
    const mainSections = visibleSections.filter((s) => !sidebarKeys.has(s));

    return (
      <div style={baseStyle} className={`grid grid-cols-[31%_69%] shadow-sm ${className}`}>
        <aside className="border-r border-slate-200 bg-slate-50 px-7 py-10">
          {p.photoUrl && (
            <img
              src={p.photoUrl}
              alt={p.fullName}
              className="mb-3 h-16 w-16 rounded-full object-cover"
              style={{ border: `2px solid ${accent}` }}
            />
          )}
          <h1 className="text-[1.55em] font-bold leading-tight text-slate-900">
            {p.fullName || 'Your Name'}
          </h1>
          {p.title && (
            <div className="mt-1 text-[0.95em] font-semibold" style={{ color: accent }}>
              {p.title}
            </div>
          )}
          <div className="my-4 space-y-1 border-b border-slate-200 pb-4 text-[0.84em] text-slate-600 break-words">
            {p.email && <div>{p.email}</div>}
            {p.phone && <div>{p.phone}</div>}
            {p.location && <div>{p.location}</div>}
            {p.website && <div>{p.website}</div>}
            {p.linkedin && <div>{p.linkedin}</div>}
            {p.github && <div>{p.github}</div>}
          </div>
          {sidebarSections.map((s) => renderSection(s, 'modern'))}
        </aside>
        <main className="px-9 py-10">{mainSections.map((s) => renderSection(s, 'modern'))}</main>
      </div>
    );
  }

  if (templateId === 'executive') {
    return (
      <div style={baseStyle} className={`shadow-sm ${className}`}>
        <header className="px-11 py-9 text-white" style={{ backgroundColor: accent }}>
          <div className="flex items-center gap-4">
            {p.photoUrl && (
              <img
                src={p.photoUrl}
                alt={p.fullName}
                className="h-16 w-16 rounded-full border-2 border-white/40 object-cover"
              />
            )}
            <div>
              <h1 className="text-[2em] font-bold tracking-tight">{p.fullName || 'Your Name'}</h1>
              {p.title && <div className="mt-0.5 text-[1.05em] opacity-90">{p.title}</div>}
              <ContactRow content={content} separator="  |  " className="mt-2 text-[0.86em] opacity-85" />
            </div>
          </div>
        </header>
        <div className="px-11 py-8">{visibleSections.map((s) => renderSection(s, 'executive'))}</div>
      </div>
    );
  }

  if (templateId === 'creative') {
    return (
      <div style={baseStyle} className={`grid grid-cols-[26px_1fr] shadow-sm ${className}`}>
        <div style={{ backgroundColor: accent }} />
        <div className="px-10 py-10">
          <header className="mb-6 flex items-center justify-between gap-4 border-b-2 border-slate-100 pb-4">
            <div>
              <h1 className="text-[2.1em] font-extrabold tracking-tight text-slate-900">
                {p.fullName || 'Your Name'}
              </h1>
              {p.title && (
                <div className="mt-0.5 text-[1.05em] font-semibold" style={{ color: accent }}>
                  {p.title}
                </div>
              )}
              <ContactRow content={content} className="mt-2 text-[0.86em] text-slate-600" />
            </div>
            {p.photoUrl && (
              <img src={p.photoUrl} alt={p.fullName} className="h-16 w-16 rounded-full object-cover" />
            )}
          </header>
          {visibleSections.map((s) => renderSection(s, 'creative'))}
        </div>
      </div>
    );
  }

  if (templateId === 'minimal') {
    return (
      <div style={baseStyle} className={`px-12 py-12 shadow-sm ${className}`}>
        <header className="mb-7 flex items-center gap-4">
          {p.photoUrl && (
            <img src={p.photoUrl} alt={p.fullName} className="h-16 w-16 rounded-full object-cover" />
          )}
          <div>
            <h1 className="text-[2.1em] font-semibold tracking-tight text-zinc-950">
              {p.fullName || 'Your Name'}
            </h1>
            {p.title && <div className="text-[1em] text-zinc-600">{p.title}</div>}
            <ContactRow content={content} className="mt-2 text-[0.86em] text-zinc-500" />
          </div>
        </header>
        {visibleSections.map((s) => renderSection(s, 'minimal'))}
      </div>
    );
  }

  if (templateId === 'ats') {
    return (
      <div style={baseStyle} className={`px-11 py-10 shadow-sm ${className}`}>
        <header className="mb-4 border-b border-gray-900 pb-3">
          <h1 className="text-[1.85em] font-bold text-gray-900">{p.fullName || 'Your Name'}</h1>
          {p.title && <div className="text-[1em] text-gray-800">{p.title}</div>}
          <ContactRow content={content} className="mt-1.5 text-[0.88em] text-gray-700" />
        </header>
        {visibleSections.map((s) => renderSection(s, 'ats'))}
      </div>
    );
  }

  // Classic
  return (
    <div style={baseStyle} className={`px-11 py-10 shadow-sm ${className}`}>
      <header
        className="mb-5 pb-3 text-center"
        style={{ borderBottom: `2px solid ${accent}` }}
      >
        {p.photoUrl && (
          <img src={p.photoUrl} alt={p.fullName} className="mx-auto mb-2 h-16 w-16 rounded-full object-cover" />
        )}
        <h1 className="text-[2em] font-bold text-slate-900">{p.fullName || 'Your Name'}</h1>
        {p.title && (
          <div className="mt-0.5 text-[1.05em] font-medium" style={{ color: accent }}>
            {p.title}
          </div>
        )}
        <ContactRow content={content} className="mt-1.5 text-[0.88em] text-slate-600" />
      </header>
      {visibleSections.map((s) => renderSection(s, 'classic'))}
    </div>
  );
}
