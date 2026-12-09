import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { TEMPLATES } from '@resumeflow/shared';
import { TemplateCard } from '@/components/marketing/TemplateCard';
import { TemplateGallery } from '@/components/marketing/TemplateGallery';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { isLocale } from '@/i18n/config';
import { buildPageMetadata, localizedUrl } from '@/lib/seo';
import { TEMPLATES_HUB, getTemplatePageById } from '@/content/templates';
import { UI } from '@/content/ui';

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const hub = TEMPLATES_HUB[lang];
  return buildPageMetadata({ locale: lang, path: '/templates', title: hub.metaTitle, description: hub.metaDescription });
}

export default async function TemplatesGalleryPage({ params }: Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const hub = TEMPLATES_HUB[lang];
  const ui = UI[lang];

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: hub.h1,
    itemListElement: TEMPLATES.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: localizedUrl(lang, `/templates/${getTemplatePageById(t.id).slug}`),
      name: getTemplatePageById(t.id).copy[lang].h1,
    })),
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs locale={lang} items={[{ name: ui.templates, path: '/templates' }]} />
      <JsonLd data={itemList} />
      <div className="mt-6 max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">{hub.h1}</h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">{hub.intro}</p>
      </div>

      <TemplateGallery
        allLabel={ui.allTemplates}
        filterLabel={ui.filterLabel}
        filters={TEMPLATES.map((t) => ({ id: t.category, label: t.name }))}
        items={TEMPLATES.map((t) => ({
          id: t.id,
          category: t.category,
          card: <TemplateCard locale={lang} id={t.id} headingLevel="h2" />,
        }))}
      />
    </div>
  );
}
