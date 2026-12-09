import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { inter } from '@/lib/fonts';
import { APP_CONFIG } from '@/lib/config';

/** 404 for URLs that match no root layout at all (e.g. /unknown-language/...). */
export const metadata: Metadata = {
  title: `Page not found | ${APP_CONFIG.name}`,
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col items-center justify-center px-4 text-center font-sans">
        <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          The page you are looking for does not exist. · <span lang="uz">Siz qidirayotgan sahifa topilmadi.</span>
        </p>
        <div className="mt-6 flex gap-3 text-sm font-medium">
          <Link href="/en" hrefLang="en" className="rounded-md border px-4 py-2 hover:bg-accent">
            English
          </Link>
          <Link href="/uz" hrefLang="uz" lang="uz" className="rounded-md border px-4 py-2 hover:bg-accent">
            O‘zbekcha
          </Link>
        </div>
      </body>
    </html>
  );
}
