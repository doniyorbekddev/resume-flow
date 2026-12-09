import Link from 'next/link';
import { FileText } from 'lucide-react';
import { APP_CONFIG } from '@/lib/config';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, localePath, type Locale } from '@/i18n/config';
import { UI } from '@/content/ui';
import { LANDING_PAGES, LANDING_SLUGS } from '@/content/landing';
import { guidesForLocale } from '@/content/guides';
import { TEMPLATE_PAGES } from '@/content/templates';

/**
 * Site footer with a deliberate internal-linking structure: every public page
 * (templates, feature pages, guides) is reachable from every other public page.
 */
export function Footer({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const ui = UI[locale];
  const guides = guidesForLocale(locale);
  const linkClass = 'hover:text-foreground';

  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href={localePath(locale)} className="flex items-center gap-2 font-semibold">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>{APP_CONFIG.name}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">{ui.footer.tagline}</p>
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{ui.footer.language}</p>
              <ul className="mt-2 flex gap-3 text-sm text-muted-foreground">
                {LOCALES.map((l) => (
                  <li key={l}>
                    <Link
                      href={localePath(l)}
                      hrefLang={LOCALE_META[l].hreflang}
                      lang={LOCALE_META[l].hreflang}
                      aria-current={l === locale ? 'true' : undefined}
                      className={l === locale ? 'font-medium text-foreground' : linkClass}
                    >
                      {LOCALE_META[l].nativeLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{ui.templates}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {TEMPLATE_PAGES.map((tpl) => (
                <li key={tpl.slug}>
                  <Link href={localePath(locale, `/templates/${tpl.slug}`)} className={linkClass}>
                    {tpl.copy[locale].h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{ui.footer.product}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {LANDING_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link href={localePath(locale, `/${slug}`)} className={linkClass}>
                    {LANDING_PAGES[slug].copy[locale].navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={localePath(locale, '/templates')} className={linkClass}>
                  {ui.viewAllTemplates}
                </Link>
              </li>
            </ul>
            <h2 className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {ui.footer.account}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/register" className={linkClass}>
                  {ui.footer.createAccount}
                </Link>
              </li>
              <li>
                <Link href="/login" className={linkClass}>
                  {ui.footer.signIn}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{ui.footer.resources}</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href={localePath(locale, '/guides')} className={linkClass}>
                  {ui.guides}
                </Link>
              </li>
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={localePath(locale, `/guides/${g.slug}`)} className={linkClass}>
                    {g.localized.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t pt-6 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {APP_CONFIG.name}. {ui.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
