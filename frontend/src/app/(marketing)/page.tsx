'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  FileDown,
  LayoutTemplate,
  ShieldCheck,
  Languages,
  CheckCircle2,
  ChevronDown,
  SlidersHorizontal,
  Save,
} from 'lucide-react';
import {
  TEMPLATES,
  SHOWCASE_SAMPLE_CONTENT,
  createDefaultThemeSettings,
  type TemplateId,
} from '@resumeflow/shared';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScaledResumeThumbnail } from '@/components/templates/ScaledResumeThumbnail';
import { useI18n } from '@/lib/i18n';
import { useAuth } from '@/hooks/useAuth';

const FAQS = [
  {
    q: 'Are the resume templates ATS-friendly?',
    a: 'Yes. Every template uses clean semantic hierarchy and crisp vector text in exported PDFs. Our dedicated ATS Friendly template uses a pure single-column structure built specifically for enterprise applicant tracking systems.',
  },
  {
    q: 'Can I switch templates after writing my CV?',
    a: 'Yes. All six templates share the same structured CV data model, so you can switch layouts, accent colors, and typography at any time without losing a single word.',
  },
  {
    q: 'How does the AI writing assistant work?',
    a: 'When an AI provider key is configured on the server, you can generate summaries, refine work experience descriptions, create achievement bullet points, suggest skills, and translate between Uzbek and English — without fabricating credentials.',
  },
  {
    q: 'What format are exported resumes in?',
    a: 'Resumes are exported as print-ready A4 PDF documents rendered with headless Chromium for sharp typography, accurate page breaks, and zero clipping.',
  },
];

export default function LandingPage() {
  const { t } = useI18n();
  const { isAuthenticated } = useAuth();
  const [heroTemplate, setHeroTemplate] = useState<TemplateId>('modern');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedTplMeta = TEMPLATES.find((tpl) => tpl.id === heroTemplate) ?? TEMPLATES[1];
  const primaryHref = isAuthenticated ? '/builder/new' : '/register';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b bg-gradient-to-b from-muted/40 to-background">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24 lg:px-8">
            <div className="lg:col-span-6">
              <Badge className="mb-5 gap-1.5 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5" />
                {t.hero.badge}
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {t.hero.headline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {t.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href={primaryHref}>
                  <Button size="lg" className="gap-2">
                    {t.hero.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/templates">
                  <Button size="lg" variant="outline">
                    {t.hero.secondaryCta}
                  </Button>
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  6 professional A4 templates
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Live preview &amp; autosave
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  English &amp; Uzbek support
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border bg-card p-3 shadow-lg">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5">
                  <span className="text-xs font-medium text-muted-foreground">
                    Live Template Preview — {selectedTplMeta.name}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {TEMPLATES.slice(0, 4).map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => setHeroTemplate(tpl.id)}
                        className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                          heroTemplate === tpl.id
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                        }`}
                      >
                        {tpl.name}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="overflow-hidden rounded-lg border">
                  <ScaledResumeThumbnail
                    templateId={heroTemplate}
                    language="en"
                    themeSettings={createDefaultThemeSettings(selectedTplMeta.defaultAccent)}
                    content={SHOWCASE_SAMPLE_CONTENT}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">How it works</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              From blank page to job-ready PDF in three steps
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Choose a template',
                desc: 'Pick from six distinct, recruiter-tested layouts — from Executive and Modern to pure ATS Friendly.',
              },
              {
                step: '02',
                title: 'Tell your story',
                desc: 'Use the guided wizard or split-screen editor with live preview, autosave, and optional AI phrasing assistance.',
              },
              {
                step: '03',
                title: 'Export a crisp A4 PDF',
                desc: 'Download a print-safe, multi-page PDF with clean typography and return anytime to tailor versions for each role.',
              },
            ].map((item) => (
              <div key={item.step} className="rounded-lg border bg-card p-6">
                <span className="text-xs font-semibold text-primary">{item.step}</span>
                <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Template Gallery Preview */}
        <section className="border-y bg-muted/30 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">Templates</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Six distinct layouts. Zero compromises.
                </h2>
              </div>
              <Link href="/templates">
                <Button variant="outline" size="sm" className="gap-1.5">
                  View full gallery
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  className="group flex flex-col overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-md"
                >
                  <div className="border-b bg-muted/40 p-4">
                    <div className="overflow-hidden rounded border shadow-xs">
                      <ScaledResumeThumbnail
                        templateId={tpl.id}
                        language="en"
                        themeSettings={createDefaultThemeSettings(tpl.defaultAccent)}
                        content={SHOWCASE_SAMPLE_CONTENT}
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-semibold">{tpl.name}</h3>
                        <Badge variant="secondary">ATS {tpl.atsScore}</Badge>
                      </div>
                      <p className="mt-1.5 text-sm text-muted-foreground">{tpl.description}</p>
                    </div>
                    <div className="mt-4">
                      <Link href={isAuthenticated ? `/builder/new?template=${tpl.id}` : `/register?template=${tpl.id}`}>
                        <Button variant="outline" size="sm" className="w-full">
                          Use {tpl.name}
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Features</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Engineered like a modern productivity tool
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: LayoutTemplate,
                title: 'Instant template switching',
                desc: 'Switch between Classic, Modern, Minimal, Executive, Creative, and ATS Friendly without retyping.',
              },
              {
                icon: Sparkles,
                title: 'Truthful AI writing tools',
                desc: 'Polish summaries, tighten bullet points, and suggest relevant skills without inventing fake experience.',
              },
              {
                icon: FileDown,
                title: 'Vector-sharp A4 PDF export',
                desc: 'Generated server-side with Puppeteer for clean page breaks, crisp text selection, and print-safe margins.',
              },
              {
                icon: Save,
                title: 'Automatic cloud saving',
                desc: 'Every edit is saved automatically to PostgreSQL with undo/redo history and duplicate versions.',
              },
              {
                icon: Languages,
                title: 'Bilingual EN / UZ ready',
                desc: 'Switch UI language independently from your CV content language and translate entries seamlessly.',
              },
              {
                icon: SlidersHorizontal,
                title: 'Fine-grained layout controls',
                desc: 'Customize accent colors, font pairings, section visibility, and section order in seconds.',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="rounded-lg border bg-card p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{feat.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* AI Writing Showcase */}
        <section className="border-y bg-muted/30 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <Badge className="mb-3 gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                AI Writing Assistant
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Write sharper bullets without fabricating your career
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Our server-side AI service refines the facts you provide into concise, recruiter-ready phrasing.
                Improve action verbs, summarize your background, or translate between Uzbek and English with one click.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-foreground">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  API keys stay strictly server-side — never exposed in the browser
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Never invents employers, dates, degrees, or fake metrics
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Supports both OpenAI and Google Gemini backends
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-lg border bg-card p-6 shadow-sm">
                <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Before
                </div>
                <p className="mt-2 rounded-md border bg-muted/40 p-3 text-sm text-muted-foreground">
                  &ldquo;Worked on backend APIs and fixed database slowness. Also helped junior devs with code reviews.&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  After AI Action Verbs &amp; Bullets
                </div>
                <ul className="mt-2 space-y-2 rounded-md border border-primary/20 bg-primary/5 p-4 text-sm text-foreground list-disc pl-8">
                  <li>Optimized backend REST APIs and resolved PostgreSQL query bottlenecks.</li>
                  <li>Mentored junior engineers through structured pull-request reviews.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">FAQ</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-10 divide-y rounded-lg border bg-card">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="p-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t bg-muted/30 py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to build a resume you are proud to send?
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              Create your free account in seconds and start editing immediately.
            </p>
            <div className="mt-7 flex justify-center gap-3">
              <Link href={primaryHref}>
                <Button size="lg" className="gap-2">
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
