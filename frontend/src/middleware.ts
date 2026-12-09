import { NextResponse, type NextRequest } from 'next/server';
import { DEFAULT_LOCALE, LOCALES, LOCALE_COOKIE, isLocale, type Locale } from '@/i18n/config';

/**
 * Locale routing for unprefixed public URLs.
 *
 * "/" and legacy paths such as "/templates" redirect (307) to the visitor's locale:
 * saved preference cookie → Accept-Language → English. Crawlers send no cookie and
 * usually no Accept-Language, so they land on /en, which is also the x-default.
 * All localized URLs (/en/…, /uz/…) are served as-is — no redirects based on IP or headers.
 */
function pickLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(cookie)) return cookie;

  const header = req.headers.get('accept-language') ?? '';
  const preferred = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { lang: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { lang } of preferred) {
    if ((LOCALES as readonly string[]).includes(lang)) return lang as Locale;
  }
  return DEFAULT_LOCALE;
}

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = `/${pickLocale(req)}${req.nextUrl.pathname === '/' ? '' : req.nextUrl.pathname}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set('Vary', 'Accept-Language, Cookie');
  return res;
}

export const config = {
  matcher: [
    '/',
    '/templates',
    '/templates/:path*',
    '/guides',
    '/guides/:path*',
    '/free-cv-maker',
    '/ai-resume-builder',
    '/ats-resume-builder',
  ],
};
