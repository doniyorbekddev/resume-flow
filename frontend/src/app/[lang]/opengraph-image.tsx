import { ImageResponse } from 'next/og';
import { LOCALES, isLocale } from '@/i18n/config';
import { APP_CONFIG } from '@/lib/config';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${APP_CONFIG.name} — free online CV maker`;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const COPY = {
  en: { title: 'Free online CV maker', sub: 'Professional templates · AI writing help · A4 PDF export' },
  uz: { title: 'Bepul onlayn CV yaratish', sub: 'Professional shablonlar · AI yordamchi · A4 PDF' },
} as const;

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const copy = COPY[isLocale(lang) ? lang : 'en'];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #eef2ff 0%, #ffffff 60%)',
          color: '#0f172a',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: '#3b5bdb',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            {APP_CONFIG.name.charAt(0)}
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{APP_CONFIG.name}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{copy.title}</div>
          <div style={{ marginTop: 24, fontSize: 32, color: '#475569' }}>{copy.sub}</div>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {['Classic', 'Modern', 'Minimal', 'Executive', 'Creative', 'ATS'].map((name) => (
            <div
              key={name}
              style={{
                display: 'flex',
                padding: '10px 20px',
                borderRadius: 999,
                border: '2px solid #c7d2fe',
                fontSize: 24,
                color: '#3b5bdb',
                background: '#fff',
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
