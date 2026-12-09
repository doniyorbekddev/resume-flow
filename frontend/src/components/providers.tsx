'use client';

import React, { useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { I18nProvider } from '@/lib/i18n';
import type { Locale } from '@/i18n/config';

export function Providers({ children, locale }: { children: React.ReactNode; locale?: Locale }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <QueryClientProvider client={queryClient}>
        <I18nProvider locale={locale}>
          {children}
          <Toaster position="bottom-right" richColors closeButton />
        </I18nProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
