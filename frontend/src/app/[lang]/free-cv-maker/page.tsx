import { notFound } from 'next/navigation';
import { LandingPageView } from '@/components/marketing/LandingPageView';
import { isLocale } from '@/i18n/config';
import { landingMetadata } from '@/lib/landing-route';

export const generateMetadata = landingMetadata('free-cv-maker');

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <LandingPageView locale={lang} slug="free-cv-maker" />;
}
