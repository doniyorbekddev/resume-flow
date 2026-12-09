import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { TEMPLATES } from '@resumeflow/shared';
import { Badge } from '@/components/ui/badge';
import { CreateCvLink } from '@/components/marketing/CreateCvLink';
import { SampleTemplatePreview } from '@/components/marketing/SampleTemplatePreview';
import { Faq } from '@/components/marketing/Faq';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { LOCALES, isLocale, localePath } from '@/i18n/config';
import { buildPageMetadata } from '@/lib/seo';
import { TEMPLATE_HOW_TO, TEMPLATE_PAGES, getTemplatePage, getTemplatePageById } from '@/content/templates';
import { getGuide } from '@/content/guides';
import { UI } from '@/content/ui';

type Params = { params: Promise<{ lang: string; slug: string }> };

// Unknown slugs fall through to notFound() so the localized 404 renders inside the site layout.
export const dynamicParams = true;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => TEMPLATE_PAGES.map((t) => ({ lang, slug: t.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const page = getTemplatePage(slug);
  if (!isLocale(lang) || !page) return {};
  const copy = page.copy[lang];
  return buildPageMetadata({
    locale: lang,
    path: `/templates/${page.slug}`,
    title: copy.metaTitle,
    description: copy.metaDescription,
  });
}

export default async function TemplateDetailPage({ params }: Params) {
  const { lang, slug } = await params;
  const page = getTemplatePage(slug);
  if (!isLocale(lang) || !page) notFound();

  const ui = UI[lang];
  const copy = page.copy[lang];
  const meta = TEMPLATES.find((t) => t.id === page.id)!;
  const howTo = TEMPLATE_HOW_TO[lang];

  return (
    <article className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        locale={lang}
        items={[
          { name: ui.templates, path: '/templates' },
          { name: copy.h1, path: `/templates/${page.slug}` },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Badge variant="secondary">{page.id === 'modern' ? ui.twoColumns : ui.singleColumn}</Badge>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{copy.h1}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">{copy.intro}</p>
          <div className="mt-6">
            <CreateCvLink template={page.id} size="lg" className="gap-2">
              {ui.useTemplate}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CreateCvLink>
          </div>

          <section className="mt-12">
            <h2 className="text-xl font-semibold tracking-tight">{ui.overviewTitle}</h2>
            {copy.overview.map((p) => (
              <p key={p} className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {p}
              </p>
            ))}
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{ui.bestForTitle}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {copy.bestFor.map((b) => (
                <li key={b.title} className="rounded-lg border bg-card p-4">
                  <h3 className="text-sm font-semibold">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{ui.designTitle}</h2>
            <ul className="mt-4 space-y-2.5">
              {copy.design.map((d) => (
                <li key={d} className="flex gap-2 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{copy.atsTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{copy.ats}</p>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{howTo.title}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {howTo.steps(meta.name).map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{ui.tipsTitle}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {copy.tips.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold tracking-tight">{ui.faq}</h2>
            <div className="mt-4">
              <Faq items={copy.faqs} />
            </div>
          </section>
        </div>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="rounded-xl border bg-muted/40 p-4">
              <div className="overflow-hidden rounded border bg-white shadow-sm">
                <SampleTemplatePreview templateId={page.id} label={ui.previewLabel(meta.name)} lazy={false} />
              </div>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-16 rounded-xl border bg-muted/30 p-8 text-center">
        <h2 className="text-2xl font-bold tracking-tight">{ui.templateCta(meta.name)}</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">{ui.templateCtaText}</p>
        <div className="mt-6 flex justify-center">
          <CreateCvLink template={page.id} size="lg" className="gap-2">
            {ui.useTemplate}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CreateCvLink>
        </div>
      </section>

      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="text-lg font-semibold tracking-tight">{ui.relatedTemplates}</h2>
          <ul className="mt-4 space-y-3">
            {page.related.map((id) => {
              const rel = getTemplatePageById(id);
              return (
                <li key={id}>
                  <Link
                    href={localePath(lang, `/templates/${rel.slug}`)}
                    className="block rounded-lg border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <span className="text-sm font-semibold">{rel.copy[lang].h1}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{rel.copy[lang].intro}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href={localePath(lang, '/templates')}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            {ui.viewAllTemplates}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </section>
        <section>
          <h2 className="text-lg font-semibold tracking-tight">{ui.relatedGuides}</h2>
          <ul className="mt-4 space-y-3">
            {page.guides.map((gslug) => {
              const g = getGuide(gslug)?.copy[lang];
              if (!g) return null;
              return (
                <li key={gslug}>
                  <Link
                    href={localePath(lang, `/guides/${gslug}`)}
                    className="block rounded-lg border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <span className="text-sm font-semibold">{g.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{g.excerpt}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </article>
  );
}
