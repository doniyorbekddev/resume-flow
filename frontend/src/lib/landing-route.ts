import type { Metadata } from 'next';
import { isLocale } from '@/i18n/config';
import { buildPageMetadata } from '@/lib/seo';
import { LANDING_PAGES, type LandingSlug } from '@/content/landing';

/** generateMetadata factory shared by the feature landing routes. */
export function landingMetadata(slug: LandingSlug) {
  return async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) return {};
    const c = LANDING_PAGES[slug].copy[lang];
    return buildPageMetadata({ locale: lang, path: `/${slug}`, title: c.metaTitle, description: c.metaDescription });
  };
}
