import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/**
 * Crawl rules.
 * - Public marketing pages and all assets (/_next/, icons, OG images) are crawlable.
 * - Authenticated app areas are disallowed: they are client-rendered behind login and have no search value.
 * - /login, /register and /forgot-password are deliberately NOT disallowed: they carry
 *   `noindex` (meta + X-Robots-Tag), and Google must be able to crawl them to see it.
 *   Disallowing them could leave URL-only entries in the index.
 */
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : true;

  // Never let preview deployments be indexed.
  if (!isProduction) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard', '/builder/', '/account', '/settings', '/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
