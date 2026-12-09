import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { GuideBody } from '@/components/guides/GuideBody';
import { CreateCvLink } from '@/components/marketing/CreateCvLink';
import { isLocale, localePath, type Locale } from '@/i18n/config';
import { buildPageMetadata } from '@/lib/seo';
import { articleSchema } from '@/lib/structured-data';
import { formatDate } from '@/lib/format';
import { GUIDES, getGuide, guideLocales, guidesForLocale, readingMinutes } from '@/content/guides';
import { getTemplatePageById } from '@/content/templates';
import { UI } from '@/content/ui';

type Params = { params: Promise<{ lang: string; slug: string }> };

// Unknown slugs fall through to notFound() so the localized 404 renders inside the site layout.
export const dynamicParams = true;

/** Only generate (locale, slug) pairs that have a real translation — no empty or duplicate pages. */
export function generateStaticParams() {
  return GUIDES.flatMap((g) => guideLocales(g).map((lang) => ({ lang, slug: g.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const guide = getGuide(slug);
  if (!isLocale(lang) || !guide?.copy[lang]) return {};
  const copy = guide.copy[lang]!;
  return buildPageMetadata({
    locale: lang,
    path: `/guides/${guide.slug}`,
    title: copy.metaTitle,
    description: copy.metaDescription,
    locales: guideLocales(guide),
    ogType: 'article',
    publishedTime: guide.datePublished,
    modifiedTime: guide.dateModified,
  });
}

export default async function GuidePage({ params }: Params) {
  const { lang, slug } = await params;
  const guide = getGuide(slug);
  if (!isLocale(lang) || !guide?.copy[lang]) notFound();
  const locale: Locale = lang;
  const copy = guide.copy[locale]!;
  const ui = UI[locale];
  const path = `/guides/${guide.slug}`;
  const moreGuides = guidesForLocale(locale).filter((g) => g.slug !== guide.slug);

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={articleSchema({
          locale,
          path,
          headline: copy.title,
          description: copy.metaDescription,
          datePublished: guide.datePublished,
          dateModified: guide.dateModified,
        })}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { name: ui.guides, path: '/guides' },
          { name: copy.title, path },
        ]}
      />

      <header className="mt-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{copy.excerpt}</p>
        <p className="mt-4 text-xs text-muted-foreground">
          {ui.updated} <time dateTime={guide.dateModified}>{formatDate(guide.dateModified, locale)}</time> ·{' '}
          {readingMinutes(copy)} {ui.minRead}
        </p>
      </header>

      <nav aria-label={ui.onThisPage} className="mt-8 rounded-lg border bg-muted/30 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{ui.onThisPage}</p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm">
          {copy.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-foreground hover:text-primary">
                {s.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-10">
        <GuideBody sections={copy.sections} locale={locale} />
      </div>

      <aside className="mt-14 rounded-xl border bg-muted/30 p-6 sm:p-8">
        <h2 className="text-xl font-bold tracking-tight">{ui.guideCta}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{ui.guideCtaText}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {guide.relatedTemplates.map((id) => {
            const tpl = getTemplatePageById(id);
            return (
              <li key={id}>
                <Link
                  href={localePath(locale, `/templates/${tpl.slug}`)}
                  className="block h-full rounded-lg border bg-card p-4 text-sm font-medium transition-colors hover:border-primary/40"
                >
                  {tpl.copy[locale].h1}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-6">
          <CreateCvLink className="gap-2">
            {ui.createCvFree}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </CreateCvLink>
        </div>
      </aside>

      {moreGuides.length > 0 && (
        <section className="mt-14">
          <h2 className="text-lg font-semibold tracking-tight">{ui.relatedGuides}</h2>
          <ul className="mt-4 space-y-3">
            {moreGuides.map((g) => (
              <li key={g.slug}>
                <Link
                  href={localePath(locale, `/guides/${g.slug}`)}
                  className="block rounded-lg border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <span className="text-sm font-semibold">{g.localized.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{g.localized.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
