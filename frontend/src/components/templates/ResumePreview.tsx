'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import {
  A4_WIDTH_PX,
  renderResumeFragment,
  type ResumeContent,
  type ThemeSettings,
  type TemplateId,
  type ResumeLanguage,
} from '@resumeflow/shared';

interface ResumePreviewProps {
  templateId: TemplateId;
  language: ResumeLanguage;
  themeSettings: ThemeSettings;
  content: ResumeContent;
  className?: string;
}

/**
 * Renders the exact same HTML/CSS fragment used by the backend PDF renderer
 * inside an isolated Shadow DOM so app Tailwind styles never leak into the CV
 * and the live preview matches the exported A4 PDF.
 */
export function ResumePreview({
  templateId,
  language,
  themeSettings,
  content,
  className = '',
}: ResumePreviewProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  const { css, html } = useMemo(
    () =>
      renderResumeFragment(
        { templateId, language, themeSettings, content },
        'preview',
      ),
    [templateId, language, themeSettings, content],
  );

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const shadow = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `<style>${css}</style>${html}`;
  }, [css, html]);

  return (
    <div
      ref={hostRef}
      style={{ width: `${A4_WIDTH_PX}px`, backgroundColor: '#ffffff' }}
      className={className}
    />
  );
}
