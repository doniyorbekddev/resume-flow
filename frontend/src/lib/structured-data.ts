import { LOCALE_META, type Locale } from '@/i18n/config';
import { SITE, absoluteUrl } from './site';
import { localizedUrl } from './seo';

/**
 * JSON-LD builders. Only properties backed by real, visible product information are emitted:
 * no ratings, reviews, awards or invented prices.
 */

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl(SITE.logoPath),
    ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
  };
}

export function websiteSchema(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE.name,
    url: localizedUrl(locale, '/'),
    inLanguage: LOCALE_META[locale].hreflang,
    publisher: { '@id': ORG_ID },
  };
}

export function softwareApplicationSchema(locale: Locale, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE.name,
    url: localizedUrl(locale, '/'),
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web browser',
    inLanguage: ['en', 'uz'],
    publisher: { '@id': ORG_ID },
    ...(SITE.isFree
      ? { offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }
      : {}),
  };
}

export interface BreadcrumbItem {
  name: string;
  /** Path without locale prefix. */
  path: string;
}

export function breadcrumbSchema(locale: Locale, items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: localizedUrl(locale, item.path),
    })),
  };
}

export function articleSchema(params: {
  locale: Locale;
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
}) {
  const url = localizedUrl(params.locale, params.path);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    inLanguage: LOCALE_META[params.locale].hreflang,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    image: [absoluteUrl(`/${params.locale}/opengraph-image`)],
    author: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: SITE.url },
    publisher: { '@id': ORG_ID },
  };
}
