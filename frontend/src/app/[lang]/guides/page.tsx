import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { isLocale, localePath } from '@/i18n/config';
import { buildPageMetadata } from '@/lib/seo';
import { formatDate } from '@/lib/format';
import { GUIDES_HUB, GUIDE_CATEGORIES, guidesForLocale, readingMinutes, type GuideCategory } from '@/content/guides';
import { UI } from '@/content/ui';

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const hub = GUIDES_HUB[lang];
  return buildPageMetadata({ locale: lang, path: '/guides', title: hub.metaTitle, description: hub.metaDescription });
}

export default async function GuidesHubPage({ params }: Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const hub = GUIDES_HUB[lang];
  const ui = UI[lang];
  const guides = guidesForLocale(lang);

  // Only categories that actually contain articles are shown — no empty category pages.
  const categories = (Object.keys(GUIDE_CATEGORIES) as GuideCategory[]).filter((cat) =>
    guides.some((g) => g.category === cat),
  );

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs locale={lang} items={[{ name: ui.guides, path: '/guides' }]} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{hub.h1}</h1>
        <p className="mt-3 text-base text-muted-foreground">{hub.intro}</p>
      </div>

      {categories.map((cat) => (
        <section key={cat} className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight">{GUIDE_CATEGORIES[cat][lang]}</h2>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {guides
              .filter((g) => g.category === cat)
              .map((g) => (
                <li key={g.slug}>
                  <article className="flex h-full flex-col rounded-lg border bg-card p-6">
                    <h3 className="text-lg font-semibold leading-snug">
                      <Link href={localePath(lang, `/guides/${g.slug}`)} className="hover:text-primary">
                        {g.localized.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{g.localized.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        <time dateTime={g.dateModified}>{formatDate(g.dateModified, lang)}</time> ·{' '}
                        {readingMinutes(g.localized)} {ui.minRead}
                      </span>
                      <Link
                        href={localePath(lang, `/guides/${g.slug}`)}
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                        aria-label={`${ui.readGuide}: ${g.localized.title}`}
                      >
                        {ui.readGuide}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
