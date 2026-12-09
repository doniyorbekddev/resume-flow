'use client';

import {
  TEMPLATES,
  SHOWCASE_SAMPLE_CONTENT,
  createDefaultThemeSettings,
  type TemplateId,
} from '@resumeflow/shared';
import { ScaledResumeThumbnail } from '@/components/templates/ScaledResumeThumbnail';

/**
 * A template preview filled with the shared sample CV.
 * The sample data is imported client-side so it is not serialized into the page payload once per card.
 */
export function SampleTemplatePreview({
  templateId,
  label,
  lazy = true,
}: {
  templateId: TemplateId;
  label: string;
  lazy?: boolean;
}) {
  const meta = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[0];
  return (
    <ScaledResumeThumbnail
      templateId={templateId}
      language="en"
      themeSettings={createDefaultThemeSettings(meta.defaultAccent)}
      content={SHOWCASE_SAMPLE_CONTENT}
      label={label}
      lazy={lazy}
    />
  );
}
