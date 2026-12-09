'use client';

import Link from 'next/link';
import { FileQuestion, ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';
import { localePath } from '@/i18n/config';
import { UI } from '@/content/ui';

/** Localized 404 content; rendered by app/[lang]/not-found.tsx. */
export function LocalizedNotFound() {
  const { locale } = useI18n();
  const t = UI[locale].notFound;
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg border bg-muted">
        <FileQuestion className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
      </div>
      <h1 className="mt-5 text-2xl font-semibold tracking-tight">{t.title}</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{t.text}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href={localePath(locale)} className={buttonVariants({ variant: 'outline' })}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.back}
        </Link>
        <Link href={localePath(locale, '/templates')} className={buttonVariants()}>
          {t.templates}
        </Link>
      </div>
    </div>
  );
}
