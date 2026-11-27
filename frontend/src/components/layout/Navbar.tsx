'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { FileText, Moon, Sun, Menu, X, Globe, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { APP_CONFIG } from '@/lib/config';
import { useAuth } from '@/hooks/useAuth';
import { useI18n } from '@/lib/i18n';

export function Navbar() {
  const { user, logout, isLoggingOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { locale, setLocale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <FileText className="h-4 w-4" />
          </span>
          <span className="text-base">{APP_CONFIG.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          <Link href="/templates" className="transition-colors hover:text-foreground">
            {t.nav.templates}
          </Link>
          <Link href="/#how-it-works" className="transition-colors hover:text-foreground">
            {t.nav.howItWorks}
          </Link>
          <Link href="/#features" className="transition-colors hover:text-foreground">
            {t.nav.features}
          </Link>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setLocale(locale === 'en' ? 'uz' : 'en')}
            title="Switch language"
          >
            <Globe className="h-4 w-4" />
            <span className="uppercase">{locale}</span>
          </Button>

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
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  <LayoutDashboard className="h-4 w-4" />
                  {t.nav.dashboard}
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={logout} disabled={isLoggingOut}>
                <LogOut className="h-4 w-4" />
                {t.nav.logout}
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  {t.nav.login}
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">{t.nav.getStarted}</Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t bg-background px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/templates" onClick={() => setMobileOpen(false)} className="py-1 font-medium">
              {t.nav.templates}
            </Link>
            <Link href="/#how-it-works" onClick={() => setMobileOpen(false)} className="py-1 font-medium">
              {t.nav.howItWorks}
            </Link>
            <Link href="/#features" onClick={() => setMobileOpen(false)} className="py-1 font-medium">
              {t.nav.features}
            </Link>
            <div className="flex items-center gap-2 border-t pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setLocale(locale === 'en' ? 'uz' : 'en')}
              >
                <Globe className="h-4 w-4" />
                {locale === 'en' ? "O'zbekcha" : 'English'}
              </Button>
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
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full">{t.nav.dashboard}</Button>
                  </Link>
                  <Button variant="outline" className="w-full" onClick={logout}>
                    {t.nav.logout}
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    <Button variant="outline" className="w-full">
                      {t.nav.login}
                    </Button>
                  </Link>
                  <Link href="/register" onClick={() => setMobileOpen(false)}>
                    <Button className="w-full">{t.nav.getStarted}</Button>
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
