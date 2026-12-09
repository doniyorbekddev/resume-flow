'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  A4_WIDTH_PX,
  A4_HEIGHT_PX,
  type ResumeContent,
  type ThemeSettings,
  type TemplateId,
  type ResumeLanguage,
} from '@resumeflow/shared';
import { ResumePreview } from './ResumePreview';

interface ScaledResumeThumbnailProps {
  templateId: TemplateId;
  language: ResumeLanguage;
  themeSettings: ThemeSettings;
  content: ResumeContent;
  /** When true, grows vertically to show all pages of a long CV without clipping. */
  fullHeight?: boolean;
  /** Accessible label when rendered as a static preview thumbnail. */
  label?: string;
  /** Defer mounting the preview until the container nears the viewport. */
  lazy?: boolean;
  className?: string;
}

/**
 * Scales the real 794px-wide A4 ResumePreview to fit any container width smoothly.
 */
export function ScaledResumeThumbnail({
  templateId,
  language,
  themeSettings,
  content,
  fullHeight = false,
  label,
  lazy = false,
  className = '',
}: ScaledResumeThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.35);
  const [contentHeight, setContentHeight] = useState(A4_HEIGHT_PX);
  const [visible, setVisible] = useState(!lazy);

  useEffect(() => {
    if (!lazy || visible) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lazy, visible]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / A4_WIDTH_PX);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!fullHeight) return;
    const inner = innerRef.current;
    if (!inner) return;

    const measure = () => {
      const h = Math.max(A4_HEIGHT_PX, inner.scrollHeight);
      setContentHeight(h);
    };

    measure();
    const raf = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [fullHeight, templateId, language, themeSettings, content]);

  const pageCount = Math.max(1, Math.ceil(contentHeight / A4_HEIGHT_PX));

  return (
    <div
      ref={containerRef}
      role={label ? 'img' : undefined}
      aria-label={label}
      className={`relative w-full overflow-hidden bg-white ${className}`}
      style={
        fullHeight
          ? { height: `${Math.ceil(contentHeight * scale)}px` }
          : { aspectRatio: `${A4_WIDTH_PX} / ${A4_HEIGHT_PX}` }
      }
    >
      <div
        ref={innerRef}
        className="pointer-events-none origin-top-left"
        style={{
          width: `${A4_WIDTH_PX}px`,
          transform: `scale(${scale})`,
        }}
      >
        {visible && (
          <ResumePreview
            templateId={templateId}
            language={language}
            themeSettings={themeSettings}
            content={content}
          />
        )}
      </div>

      {/* Subtle page-break indicator lines for multi-page CVs in full-height editor preview */}
      {fullHeight &&
        pageCount > 1 &&
        Array.from({ length: pageCount - 1 }, (_, i) => (
          <div
            key={i}
            className="pointer-events-none absolute inset-x-0 border-t border-dashed border-slate-300"
            style={{ top: `${Math.round((i + 1) * A4_HEIGHT_PX * scale)}px` }}
          >
            <span className="absolute right-2 -top-2.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
              Page {i + 2}
            </span>
          </div>
        ))}
    </div>
  );
}
