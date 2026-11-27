'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ResumePreview } from './ResumePreview';
import type { ResumeContent, ThemeSettings, TemplateId, ResumeLanguage } from '@resumeflow/shared';

interface ScaledResumeThumbnailProps {
  templateId: TemplateId;
  language: ResumeLanguage;
  themeSettings: ThemeSettings;
  content: ResumeContent;
  className?: string;
}

/**
 * Scales the real 794x1123 A4 ResumePreview to fit any container width smoothly.
 */
export function ScaledResumeThumbnail({
  templateId,
  language,
  themeSettings,
  content,
  className = '',
}: ScaledResumeThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 794);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-white ${className}`}
      style={{ aspectRatio: '794 / 1123' }}
    >
      <div
        className="pointer-events-none origin-top-left"
        style={{
          width: '794px',
          transform: `scale(${scale})`,
        }}
      >
        <ResumePreview
          templateId={templateId}
          language={language}
          themeSettings={themeSettings}
          content={content}
        />
      </div>
    </div>
  );
}
