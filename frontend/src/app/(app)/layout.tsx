import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { Providers } from '@/components/providers';
import { Analytics } from '@/components/analytics/Analytics';
import { APP_CONFIG } from '@/lib/config';
import { inter } from '@/lib/fonts';
import { SITE_URL } from '@/lib/site';
import { NOINDEX_METADATA } from '@/lib/seo';

/**
 * Root layout for private application pages (dashboard, builder, auth).
 * Nothing under this layout may be indexed: robots meta here + X-Robots-Tag header in next.config.ts.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: APP_CONFIG.name,
    template: `%s | ${APP_CONFIG.name}`,
  },
  applicationName: APP_CONFIG.name,
  ...NOINDEX_METADATA,
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1120' },
  ],
};

export default function AppRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen font-sans">
        <Providers>
          {children}
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
