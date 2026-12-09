import type { Metadata } from 'next';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, localePath, type Locale } from '@/i18n/config';
import { SITE, absoluteUrl } from './site';

/** Absolute URL of a localized public page. */
export function localizedUrl(locale: Locale, path = '/'): string {
  return absoluteUrl(localePath(locale, path));
}

/**
 * hreflang map for a page that exists at the same `path` in each of `locales`.
 * x-default points at the default-locale version.
 */
export function languageAlternates(path: string, locales: readonly Locale[] = LOCALES): Record<string, string> {
  const map: Record<string, string> = {};
  for (const l of locales) map[LOCALE_META[l].hreflang] = localizedUrl(l, path);
  const xDefault = locales.includes(DEFAULT_LOCALE) ? DEFAULT_LOCALE : locales[0];
  map['x-default'] = localizedUrl(xDefault, path);
  return map;
}

interface PageSeoInput {
  locale: Locale;
  /** Path without locale prefix, e.g. '/templates/modern-cv' or '/' for home. */
  path: string;
  /** Page title without brand suffix (the layout template appends "| Brand"). */
  title: string;
  description: string;
  /** Render the title exactly as given (no "| Brand" suffix). */
  absoluteTitle?: boolean;
  /** Locales in which this page exists (defaults to all published locales). */
  locales?: readonly Locale[];
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

/** Build complete, unique metadata for a public page: canonical, hreflang, OG, Twitter, robots. */
export function buildPageMetadata(input: PageSeoInput): Metadata {
  const { locale, path, title, description, absoluteTitle, locales = LOCALES, ogType = 'website' } = input;
  const canonical = localizedUrl(locale, path);
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  const alternateLocales = locales.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale);

  const image = {
    url: `/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: `${SITE.name}`,
  };

  return {
    // Always absolute: the brand suffix is applied here so every page (including the
    // homepage, which shares a segment with the layout) gets a consistent title.
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical,
      languages: languageAlternates(path, locales),
    },
    robots: input.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    openGraph: {
      type: ogType,
      url: canonical,
      siteName: SITE.name,
      title: fullTitle,
      description,
      locale: LOCALE_META[locale].ogLocale,
      alternateLocale: alternateLocales,
      images: [image],
      ...(ogType === 'article'
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image.url],
      ...(SITE.twitterHandle ? { site: SITE.twitterHandle } : {}),
    },
  };
}

/** Metadata for private/app pages that must never be indexed. */
export const NOINDEX_METADATA: Metadata = {
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

/** Search-engine verification tags, configured only through environment variables. */
export function verificationMetadata(): Metadata['verification'] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  const yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
  if (!google && !yandex && !bing) return undefined;
  return {
    ...(google ? { google } : {}),
    ...(yandex ? { yandex } : {}),
    ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
  };
}
