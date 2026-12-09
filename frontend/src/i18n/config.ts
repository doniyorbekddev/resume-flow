/**
 * Locale configuration for public (indexable) pages.
 *
 * Public marketing pages live under /{locale}/… (e.g. /en/templates, /uz/templates).
 * Private application pages (dashboard, builder, auth) are not localized by URL.
 *
 * Russian is prepared but not yet enabled. To launch it:
 *   1. Add 'ru' to LOCALES below.
 *   2. TypeScript will then flag every content dictionary missing a `ru` entry —
 *      add professionally written Russian copy for each one (no machine translation).
 *   3. Rebuild — routes, hreflang, sitemap entries and the language switcher pick it up automatically.
 */
export const LOCALES = ['en', 'uz'] as const;
export type Locale = (typeof LOCALES)[number];

/** Locales that exist in the architecture but are not yet published. */
export const PLANNED_LOCALES = ['ru'] as const;

export const DEFAULT_LOCALE: Locale = 'en';

/** Cookie (mirrors localStorage) used by middleware to pick a locale for unprefixed URLs. */
export const LOCALE_COOKIE = 'rf_ui_locale';

export const LOCALE_META: Record<
  Locale | (typeof PLANNED_LOCALES)[number],
  { hreflang: string; ogLocale: string; label: string; nativeLabel: string }
> = {
  en: { hreflang: 'en', ogLocale: 'en_US', label: 'English', nativeLabel: 'English' },
  uz: { hreflang: 'uz', ogLocale: 'uz_UZ', label: 'Uzbek', nativeLabel: 'O‘zbekcha' },
  ru: { hreflang: 'ru', ogLocale: 'ru_RU', label: 'Russian', nativeLabel: 'Русский' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Build a locale-prefixed path: localePath('uz', '/templates') → '/uz/templates'. */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path === '/' || path === '' ? '' : path.startsWith('/') || path.startsWith('#') ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/**
 * If `pathname` is a localized public path, return the same path in `target` locale.
 * Returns null for non-localized (private) paths.
 */
export function switchLocalePath(pathname: string, target: Locale): string | null {
  const segments = pathname.split('/');
  if (!isLocale(segments[1])) return null;
  segments[1] = target;
  return segments.join('/') || '/';
}
