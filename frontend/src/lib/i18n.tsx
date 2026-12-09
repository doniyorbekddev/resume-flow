'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { LOCALE_COOKIE, isLocale, type Locale } from '@/i18n/config';

export type UiLocale = Locale;

const dictionaries = {
  en: {
    nav: {
      templates: 'Templates',
      howItWorks: 'How it works',
      features: 'Features',
      guides: 'CV guides',
      login: 'Log in',
      getStarted: 'Get started',
      dashboard: 'Dashboard',
      logout: 'Log out',
    },
    dashboard: {
      welcome: 'Welcome back',
      subtitle: 'Manage, refine, and export your resumes from one focused workspace.',
      createNew: 'Create new CV',
      quickBlank: 'Blank CV',
      wizardCta: 'Guided wizard',
      totalResumes: 'Total CVs',
      published: 'Published',
      drafts: 'Drafts',
      emptyTitle: 'Create your first professional CV',
      emptySubtitle:
        'Choose from six recruiter-tested templates, write with optional AI assistance, and export a print-ready A4 PDF.',
      edit: 'Edit',
      duplicate: 'Duplicate',
      rename: 'Rename',
      delete: 'Delete',
    },
    editor: {
      saving: 'Saving...',
      saved: 'Saved',
      unsaved: 'Unsaved changes',
      error: 'Save failed',
      downloadPdf: 'Download PDF',
      templates: 'Templates',
      settings: 'Design & Layout',
      editTab: 'Edit',
      previewTab: 'Preview',
    },
  },
  uz: {
    nav: {
      templates: 'Shablonlar',
      howItWorks: 'Qanday ishlaydi',
      features: 'Imkoniyatlar',
      guides: 'Qo‘llanmalar',
      login: 'Kirish',
      getStarted: 'Boshlash',
      dashboard: 'Boshqaruv paneli',
      logout: 'Chiqish',
    },
    dashboard: {
      welcome: 'Xush kelibsiz',
      subtitle: 'Barcha rezyumelaringizni bir joydan boshqaring, tahrirlang va PDF yuklab oling.',
      createNew: 'Yangi CV yaratish',
      quickBlank: 'Bo‘sh CV',
      wizardCta: 'Bosqichma-bosqich ustoz',
      totalResumes: 'Jami CVlar',
      published: 'Tayyor',
      drafts: 'Qoralamalar',
      emptyTitle: 'Birinchi professional CVingizni yarating',
      emptySubtitle:
        'Oltita zamonaviy shablondan birini tanlang, AI yordamidan foydalaning va sifatli A4 PDF yuklab oling.',
      edit: 'Tahrirlash',
      duplicate: 'Nusxalash',
      rename: 'Nomini o‘zgartirish',
      delete: 'O‘chirish',
    },
    editor: {
      saving: 'Saqlanmoqda...',
      saved: 'Saqlandi',
      unsaved: 'Saqlanmagan',
      error: 'Saqlashda xato',
      downloadPdf: 'PDF yuklab olish',
      templates: 'Shablonlar',
      settings: 'Dizayn va tartib',
      editTab: 'Tahrirlash',
      previewTab: 'Ko‘rish',
    },
  },
} as const satisfies Record<Locale, unknown>;

type Dictionary = (typeof dictionaries)[UiLocale];

interface I18nContextValue {
  locale: UiLocale;
  setLocale: (locale: UiLocale) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: dictionaries.en,
});

function persistLocale(next: UiLocale) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('rf_ui_locale', next);
  document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
}

/**
 * When `locale` is passed (localized public pages), the URL is the source of truth and the
 * UI renders that language on the server. Otherwise (private app pages) the saved preference is used.
 */
export function I18nProvider({ children, locale: fixedLocale }: { children: React.ReactNode; locale?: UiLocale }) {
  const [storedLocale, setLocaleState] = useState<UiLocale>(fixedLocale ?? 'en');
  const locale = fixedLocale ?? storedLocale;

  useEffect(() => {
    if (fixedLocale) {
      persistLocale(fixedLocale);
      return;
    }
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('rf_ui_locale') : null;
    if (isLocale(saved)) {
      setLocaleState(saved);
    }
  }, [fixedLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = (next: UiLocale) => {
    setLocaleState(next);
    persistLocale(next);
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t: dictionaries[locale] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
