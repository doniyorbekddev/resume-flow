import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { Providers } from '@/components/providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Analytics } from '@/components/analytics/Analytics';
import { LOCALES, isLocale } from '@/i18n/config';
import { inter } from '@/lib/fonts';
import { SITE, SITE_URL } from '@/lib/site';
import { verificationMetadata } from '@/lib/seo';
import { UI } from '@/content/ui';

/**
 * Root layout for public, indexable pages. One static HTML tree per published locale,
 * with the correct <html lang>. Any other first segment 404s (dynamicParams = false).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE.name, template: `%s | ${SITE.name}` },
    applicationName: SITE.name,
    verification: verificationMetadata(),
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1120' },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen font-sans">
        <Providers locale={lang}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:shadow"
          >
            {UI[lang].skipToContent}
          </a>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer locale={lang} />
          </div>
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
