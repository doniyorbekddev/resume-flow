import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { Faq } from '@/components/marketing/Faq';
import { CreateCvLink } from '@/components/marketing/CreateCvLink';
import { TemplateCard } from '@/components/marketing/TemplateCard';
import { localePath, type Locale } from '@/i18n/config';
import { LANDING_PAGES, LANDING_SLUGS, type LandingSlug } from '@/content/landing';
import { getGuide } from '@/content/guides';
import { UI } from '@/content/ui';

/** Shared layout for feature landing pages; all copy comes from content/landing.ts. */
export function LandingPageView({ locale, slug }: { locale: Locale; slug: LandingSlug }) {
  const entry = LANDING_PAGES[slug];
  const c = entry.copy[locale];
  const ui = UI[locale];
  const ctaTemplate = slug === 'ats-resume-builder' ? 'ats' : undefined;
  const otherLandings = LANDING_SLUGS.filter((s) => s !== slug);

  return (
    <>
      <section className="border-b bg-gradient-to-b from-muted/40 to-background">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <Breadcrumbs locale={locale} items={[{ name: c.navLabel, path: `/${slug}` }]} />
          <Badge className="mt-8">{c.badge}</Badge>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.1]">{c.h1}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{c.intro}</p>
          <div className="mt-8">
            <CreateCvLink template={ctaTemplate} size="lg" className="gap-2">
              {ui.createCvFree}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CreateCvLink>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-3">
            {c.highlights.map((h) => (
              <li key={h.title} className="rounded-lg border bg-card p-5">
                <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 className="mt-3 text-sm font-semibold">{h.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {c.sections.map((s) => (
            <section key={s.heading} className="mb-12">
              <h2 className="text-2xl font-bold tracking-tight">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-4 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-base text-foreground">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight">{c.steps.heading}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
              {c.steps.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
        </div>

        <section className="mb-16">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-bold tracking-tight">{ui.relatedTemplates}</h2>
            <Link
              href={localePath(locale, '/templates')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              {ui.viewAllTemplates}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {entry.templates.map((id) => (
              <TemplateCard key={id} locale={locale} id={id} />
            ))}
          </div>
        </section>

        <section className="mb-16 max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight">{ui.faq}</h2>
          <div className="mt-6">
            <Faq items={c.faqs} />
          </div>
        </section>

        <div className="grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="text-lg font-semibold tracking-tight">{ui.relatedGuides}</h2>
            <ul className="mt-4 space-y-3">
              {entry.guides.map((gslug) => {
                const g = getGuide(gslug)?.copy[locale];
                if (!g) return null;
                return (
                  <li key={gslug}>
                    <Link
                      href={localePath(locale, `/guides/${gslug}`)}
                      className="block rounded-lg border bg-card p-4 transition-colors hover:border-primary/40"
                    >
                      <span className="text-sm font-semibold">{g.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{g.excerpt}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold tracking-tight">{ui.footer.product}</h2>
            <ul className="mt-4 space-y-3">
              {otherLandings.map((s) => (
                <li key={s}>
                  <Link
                    href={localePath(locale, `/${s}`)}
                    className="block rounded-lg border bg-card p-4 transition-colors hover:border-primary/40"
                  >
                    <span className="text-sm font-semibold">{LANDING_PAGES[s].copy[locale].navLabel}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{LANDING_PAGES[s].copy[locale].intro}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="border-t bg-muted/30 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.ctaTitle}</h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{c.ctaText}</p>
          <div className="mt-7 flex justify-center">
            <CreateCvLink template={ctaTemplate} size="lg" className="gap-2">
              {ui.createCvFree}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CreateCvLink>
          </div>
        </div>
      </section>
    </>
  );
}
