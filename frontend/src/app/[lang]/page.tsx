import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Sparkles,
  FileDown,
  LayoutTemplate,
  ShieldCheck,
  Languages,
  CheckCircle2,
  SlidersHorizontal,
  Save,
  BookOpen,
} from 'lucide-react';
import { TEMPLATES } from '@resumeflow/shared';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { CreateCvLink } from '@/components/marketing/CreateCvLink';
import { HeroTemplatePreview } from '@/components/marketing/HeroTemplatePreview';
import { TemplateCard } from '@/components/marketing/TemplateCard';
import { Faq } from '@/components/marketing/Faq';
import { BackgroundBeams, Spotlight } from '@/components/ui/aceternity';
import { JsonLd } from '@/components/seo/JsonLd';
import { isLocale, localePath, type Locale } from '@/i18n/config';
import { buildPageMetadata } from '@/lib/seo';
import { organizationSchema, softwareApplicationSchema, websiteSchema } from '@/lib/structured-data';
import { HOME } from '@/content/home';
import { UI } from '@/content/ui';
import { LANDING_PAGES, LANDING_SLUGS } from '@/content/landing';
import { guidesForLocale } from '@/content/guides';

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = HOME[lang];
  return buildPageMetadata({ locale: lang, path: '/', title: meta.title, description: meta.description });
}

const FEATURE_ICONS = [LayoutTemplate, Sparkles, FileDown, Save, Languages, SlidersHorizontal];

export default async function HomePage({ params }: Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const c = HOME[locale];
  const ui = UI[locale];
  const guides = guidesForLocale(locale);
  const previewLabels = Object.fromEntries(TEMPLATES.map((t) => [t.id, ui.previewLabel(t.name)]));

  return (
    <>
      <JsonLd
        data={[organizationSchema(), websiteSchema(locale), softwareApplicationSchema(locale, c.meta.description)]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-muted/40 to-background">
        <BackgroundBeams />
        <Spotlight />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="min-w-0 lg:col-span-6">
            <Badge className="mb-5 gap-1.5 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {c.hero.badge}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {c.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {c.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CreateCvLink size="lg" className="gap-2">
                {ui.createCvFree}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </CreateCvLink>
              <Link href={localePath(locale, '/templates')} className={buttonVariants({ size: 'lg', variant: 'outline' })}>
                {c.hero.secondaryCta}
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              {c.hero.bullets.map((b) => (
                <li key={b} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <HeroTemplatePreview heading={c.hero.previewLabel} labelFor={previewLabels} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">{c.how.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.how.title}</h2>
        </div>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {c.how.steps.map((item, i) => (
            <li key={item.title} className="rounded-lg border bg-card p-6">
              <span className="text-xs font-semibold text-primary">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Template gallery */}
      <section className="border-y bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">{c.gallery.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.gallery.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground sm:text-base">{c.gallery.intro}</p>
            </div>
            <Link
              href={localePath(locale, '/templates')}
              className={buttonVariants({ variant: 'outline', size: 'sm', className: 'gap-1.5' })}
            >
              {c.gallery.cta}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.map((tpl) => (
              <TemplateCard key={tpl.id} locale={locale} id={tpl.id} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">{c.features.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.features.title}</h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {c.features.items.map((feat, i) => {
            const Icon = FEATURE_ICONS[i] ?? Sparkles;
            return (
              <div key={feat.title} className="rounded-lg border bg-card p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{feat.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI writing showcase */}
      <section className="border-y bg-muted/30 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Badge className="mb-3 gap-1.5">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {c.ai.badge}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.ai.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{c.ai.text}</p>
            <ul className="mt-6 space-y-2.5 text-sm text-foreground">
              {c.ai.points.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href={localePath(locale, '/ai-resume-builder')}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              {c.ai.link}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-lg border bg-card p-6 shadow-sm">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{c.ai.before}</div>
              <p className="mt-2 rounded-md border bg-muted/40 p-3 text-sm text-muted-foreground">{c.ai.beforeText}</p>
              <div className="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {c.ai.after}
              </div>
              <ul className="mt-2 list-disc space-y-2 rounded-md border border-primary/20 bg-primary/5 p-4 pl-8 text-sm text-foreground">
                {c.ai.afterBullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Explore: internal links to feature pages and guides */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.explore.title}</h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{c.explore.intro}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <ul className="grid gap-4">
            {LANDING_SLUGS.map((slug) => {
              const l = LANDING_PAGES[slug].copy[locale];
              return (
                <li key={slug}>
                  <Link
                    href={localePath(locale, `/${slug}`)}
                    className="block rounded-lg border bg-card p-5 transition-colors hover:border-primary/40"
                  >
                    <span className="flex items-center gap-1.5 text-base font-semibold">
                      {l.navLabel}
                      <ArrowRight className="h-4 w-4 text-primary" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">{l.intro}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="rounded-lg border bg-card p-6">
            <h3 className="flex items-center gap-2 text-base font-semibold">
              <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
              <Link href={localePath(locale, '/guides')} className="hover:text-primary">
                {ui.guides}
              </Link>
            </h3>
            <ul className="mt-4 space-y-4">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={localePath(locale, `/guides/${g.slug}`)}
                    className="text-sm font-medium text-foreground hover:text-primary"
                  >
                    {g.localized.title}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{g.localized.excerpt}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">{c.faq.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{c.faq.title}</h2>
          </div>
          <div className="mt-10">
            <Faq items={c.faq.items} firstOpen />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{c.cta.title}</h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{c.cta.text}</p>
          <div className="mt-7 flex justify-center gap-3">
            <CreateCvLink size="lg" className="gap-2">
              {ui.createCvFree}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </CreateCvLink>
          </div>
        </div>
      </section>
    </>
  );
}
