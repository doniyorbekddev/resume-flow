import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/providers';
import { APP_CONFIG } from '@/lib/config';

export const metadata: Metadata = {
  title: {
    default: `${APP_CONFIG.name} — Professional AI CV Builder`,
    template: `%s | ${APP_CONFIG.name}`,
  },
  description:
    'Build a beautiful, job-ready resume in minutes. Choose from recruiter-tested templates, refine your story with AI, and download a crisp A4 PDF.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
