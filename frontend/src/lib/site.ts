import { APP_CONFIG } from './config';

/**
 * Canonical origin of the public website, e.g. https://resumeflow.uz
 * Set NEXT_PUBLIC_SITE_URL in production. It must be the single preferred
 * HTTPS origin (choose www or non-www and redirect the other at the DNS/host level).
 */
function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
    'http://localhost:3000';
  return raw.replace(/\/+$/, '');
}

export const SITE_URL = resolveSiteUrl();

export const SITE = {
  name: APP_CONFIG.name,
  url: SITE_URL,
  /** Square brand mark, served from app/icon.svg. */
  logoPath: '/icon.svg',
  twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE || undefined,
  /** Public profiles of the organization (comma-separated URLs), used for Organization.sameAs. */
  sameAs: (process.env.NEXT_PUBLIC_ORG_SAME_AS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  /**
   * When true, the product is advertised as free and SoftwareApplication offers price 0.
   * Set NEXT_PUBLIC_SEO_FREE_PLAN=false if a paid-only plan is ever introduced.
   */
  isFree: process.env.NEXT_PUBLIC_SEO_FREE_PLAN !== 'false',
} as const;

export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Date the shared marketing copy was last meaningfully revised (used for sitemap lastModified). */
export const MARKETING_CONTENT_UPDATED = '2026-11-27';
