'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { TEMPLATES, type TemplateId } from '@resumeflow/shared';
import { SampleTemplatePreview } from './SampleTemplatePreview';

/** Interactive hero preview. Above the fold, so it is never lazy-rendered. */
export function HeroTemplatePreview({
  heading,
  labelFor,
}: {
  heading: string;
  labelFor: Record<string, string>;
}) {
  const [templateId, setTemplateId] = useState<TemplateId>('modern');
  const selected = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[1];

  return (
    <div className="rounded-xl border bg-card p-3 shadow-lg">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
        <span className="text-xs font-medium text-muted-foreground">
          {heading} — {selected.name}
        </span>
        <div className="flex flex-wrap gap-1">
          {TEMPLATES.slice(0, 4).map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              aria-pressed={templateId === tpl.id}
              onClick={() => setTemplateId(tpl.id)}
              className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                templateId === tpl.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              {tpl.name}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border bg-white">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={templateId}
            initial={{ opacity: 0.4, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.4, y: -4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <SampleTemplatePreview templateId={templateId} label={labelFor[templateId]} lazy={false} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
