import { LocalizedNotFound } from '@/components/marketing/LocalizedNotFound';

/**
 * Localized 404 for unknown paths under /{locale}/… (HTTP 404, never indexed).
 * Kept as a server component: Next.js 15 does not SSR a client not-found boundary at this level.
 * The client child reads the active locale from the layout's I18nProvider.
 */
export default function LocaleNotFound() {
  return <LocalizedNotFound />;
}
