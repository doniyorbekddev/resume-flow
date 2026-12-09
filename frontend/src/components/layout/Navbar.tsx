'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { FileText, Moon, Sun, Menu, X, Globe, LogOut, LayoutDashboard } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { APP_CONFIG } from '@/lib/config';
import { useAuth } from '@/hooks/useAuth';
import { useI18n } from '@/lib/i18n';
import { LOCALES, LOCALE_META, localePath, switchLocalePath, type Locale } from '@/i18n/config';
import { cn } from '@/lib/utils';

function nextLocale(current: Locale): Locale {
  const idx = LOCALES.indexOf(current);
  return LOCALES[(idx + 1) % LOCALES.length];
}

/**
 * On localized public pages the switcher is a real link to the alternate-language URL
 * (crawlable, matches hreflang). On private app pages it only changes the saved UI preference.
 */
function LanguageSwitch({ variant, onNavigate }: { variant: 'ghost' | 'outline'; onNavigate?: () => void }) {
  const { locale, setLocale } = useI18n();
  const pathname = usePathname();
  const target = nextLocale(locale);
  const href = switchLocalePath(pathname, target);
  const label = `${LOCALE_META[target].nativeLabel}`;

  if (href) {
    return (
      <Link
        href={href}
        hrefLang={LOCALE_META[target].hreflang}
        onClick={() => {
          setLocale(target);
          onNavigate?.();
        }}
        className={buttonVariants({ variant, size: 'sm' })}
        aria-label={`Switch language to ${LOCALE_META[target].label}`}
      >
        <Globe className="h-4 w-4" />
        <span className={variant === 'ghost' ? 'uppercase' : undefined}>{variant === 'ghost' ? locale : label}</span>
      </Link>
    );
  }

  return (
    <Button
      type="button"
      variant={variant}
      size="sm"
      onClick={() => setLocale(target)}
      title="Switch language"
    >
      <Globe className="h-4 w-4" />
      <span className={variant === 'ghost' ? 'uppercase' : undefined}>{variant === 'ghost' ? locale : label}</span>
    </Button>
  );
}

export function Navbar() {
  const { user, logout, isLoggingOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { locale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: localePath(locale, '/templates'), label: t.nav.templates },
    { href: localePath(locale, '/guides'), label: t.nav.guides },
    { href: `${localePath(locale)}#how-it-works`, label: t.nav.howItWorks },
    { href: `${localePath(locale)}#features`, label: t.nav.features },
  ];

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={localePath(locale)} className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-base">{APP_CONFIG.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitch variant="ghost" />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          {user ? (
            <>
              <Link href="/dashboard" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                <LayoutDashboard className="h-4 w-4" />
                {t.nav.dashboard}
              </Link>
              <Button variant="ghost" size="sm" onClick={logout} disabled={isLoggingOut}>
                <LogOut className="h-4 w-4" />
                {t.nav.logout}
              </Button>
            </>
          ) : (
            <>
              <Link href="/login" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
                {t.nav.login}
              </Link>
              <Link href="/register" className={buttonVariants({ size: 'sm' })}>
                {t.nav.getStarted}
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="py-1 font-medium">
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 border-t pt-3">
              <LanguageSwitch variant="outline" onNavigate={() => setMobileOpen(false)} />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                Theme
              </Button>
            </div>
            <div className="flex flex-col gap-2 pt-2">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className={cn(buttonVariants(), 'w-full')}
                  >
                    {t.nav.dashboard}
                  </Link>
                  <Button variant="outline" className="w-full" onClick={logout}>
                    {t.nav.logout}
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className={cn(buttonVariants({ variant: 'outline' }), 'w-full')}
                  >
                    {t.nav.login}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className={cn(buttonVariants(), 'w-full')}
                  >
                    {t.nav.getStarted}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
