import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TEMPLATES, type TemplateId } from '@resumeflow/shared';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { localePath, type Locale } from '@/i18n/config';
import { getTemplatePageById } from '@/content/templates';
import { UI } from '@/content/ui';
import { cn } from '@/lib/utils';
import { SampleTemplatePreview } from './SampleTemplatePreview';
import { CreateCvLink } from './CreateCvLink';
import { HoverSpotlightCard } from '@/components/ui/aceternity';

/** Template card used on the homepage and the gallery: preview, localized summary, detail link and CTA. */
export function TemplateCard({
  locale,
  id,
  headingLevel = 'h3',
}: {
  locale: Locale;
  id: TemplateId;
  headingLevel?: 'h2' | 'h3';
}) {
  const meta = TEMPLATES.find((t) => t.id === id)!;
  const page = getTemplatePageById(id);
  const copy = page.copy[locale];
  const ui = UI[locale];
  const detailHref = localePath(locale, `/templates/${page.slug}`);
  const Heading = headingLevel;

  return (
    <article className="h-full">
      <HoverSpotlightCard className="group flex h-full flex-col">
        <Link href={detailHref} tabIndex={-1} aria-hidden="true" className="block border-b bg-muted/40 p-4">
          <div className="overflow-hidden rounded border bg-white shadow-xs">
            <SampleTemplatePreview templateId={id} label={ui.previewLabel(meta.name)} />
          </div>
        </Link>
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <Heading className="text-base font-semibold">
                <Link href={detailHref} className="hover:text-primary">
                  {copy.h1}
                </Link>
              </Heading>
              <Badge variant="secondary">{id === 'modern' ? ui.twoColumns : ui.singleColumn}</Badge>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{copy.intro}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {copy.bestFor.slice(0, 3).map((b) => (
                <li key={b.title}>
                  <Badge variant="outline" className="text-[11px]">
                    {b.title}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <CreateCvLink template={id} className="w-full gap-1.5">
              {ui.useTemplate}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CreateCvLink>
            <Link href={detailHref} className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'w-full')}>
              {ui.viewTemplate}
            </Link>
          </div>
        </div>
      </HoverSpotlightCard>
    </article>
  );
}
