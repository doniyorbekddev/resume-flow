import type { MetadataRoute } from 'next';
import { LOCALES, type Locale } from '@/i18n/config';
import { languageAlternates, localizedUrl } from '@/lib/seo';
import { MARKETING_CONTENT_UPDATED } from '@/lib/site';
import { TEMPLATE_PAGES } from '@/content/templates';
import { LANDING_PAGES, LANDING_SLUGS } from '@/content/landing';
import { GUIDES, guideLocales } from '@/content/guides';

/**
 * XML sitemap of every indexable public URL, in every locale it exists in, with hreflang alternates.
 * lastModified comes from each content entry's real update date (not the build time).
 * Private pages, auth pages, API routes and user CVs are never listed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const add = (path: string, lastModified: string, locales: readonly Locale[] = LOCALES, priority = 0.7) => {
    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified,
        changeFrequency: 'monthly',
        priority,
        alternates: { languages: languageAlternates(path, locales) },
      });
    }
  };

  add('/', MARKETING_CONTENT_UPDATED, LOCALES, 1);
  add('/templates', MARKETING_CONTENT_UPDATED, LOCALES, 0.9);
  for (const t of TEMPLATE_PAGES) add(`/templates/${t.slug}`, t.updated, LOCALES, 0.8);
  for (const slug of LANDING_SLUGS) add(`/${slug}`, LANDING_PAGES[slug].updated, LOCALES, 0.8);

  const latestGuide = GUIDES.map((g) => g.dateModified).sort().at(-1) ?? MARKETING_CONTENT_UPDATED;
  add('/guides', latestGuide, LOCALES, 0.6);
  for (const g of GUIDES) add(`/guides/${g.slug}`, g.dateModified, guideLocales(g), 0.6);

  return entries;
}
