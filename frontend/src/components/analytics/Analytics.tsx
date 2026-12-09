'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { useI18n } from '@/lib/i18n';

/**
 * Google Analytics 4, loaded only after explicit consent.
 *
 * - Configure with NEXT_PUBLIC_GA_MEASUREMENT_ID (e.g. G-XXXXXXX). If unset, nothing renders.
 * - No analytics script or cookie is set until the visitor clicks "Accept".
 * - GA4 enhanced measurement tracks client-side route changes (history events) automatically.
 * - CV content is never sent: only standard page_view data.
 */
const RAW_GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GA_ID = RAW_GA_ID && /^G-[A-Z0-9]+$/.test(RAW_GA_ID) ? RAW_GA_ID : undefined;
const CONSENT_KEY = 'rf_analytics_consent';

type Consent = 'granted' | 'denied' | null;

const COPY = {
  en: {
    text: 'We use privacy-friendly analytics cookies to understand which pages help people build better CVs. Your CV content is never tracked.',
    accept: 'Accept',
    decline: 'Decline',
  },
  uz: {
    text: 'Qaysi sahifalar CV yaratishda ko‘proq foydali ekanini tushunish uchun analitik cookie fayllardan foydalanamiz. CV mazmuningiz hech qachon kuzatilmaydi.',
    accept: 'Roziman',
    decline: 'Rad etish',
  },
} as const;

export function Analytics() {
  const { locale } = useI18n();
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    setConsent(saved === 'granted' || saved === 'denied' ? saved : null);
    setReady(true);
  }, []);

  if (!GA_ID || !ready) return null;

  const choose = (value: Exclude<Consent, null>) => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
  };

  const copy = COPY[locale];

  return (
    <>
      {consent === 'granted' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {consent === null && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-2xl flex-col gap-3 rounded-lg border bg-background p-4 text-sm shadow-lg sm:flex-row sm:items-center"
        >
          <p className="flex-1 text-muted-foreground">{copy.text}</p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => choose('denied')}
              className="rounded-md border px-3 py-1.5 font-medium hover:bg-accent"
            >
              {copy.decline}
            </button>
            <button
              type="button"
              onClick={() => choose('granted')}
              className="rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground hover:bg-primary/90"
            >
              {copy.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
