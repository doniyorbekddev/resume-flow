'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type UiLocale = 'en' | 'uz';

const dictionaries = {
  en: {
    nav: {
      templates: 'Templates',
      howItWorks: 'How it works',
      features: 'Features',
      login: 'Log in',
      getStarted: 'Get started',
      dashboard: 'Dashboard',
      logout: 'Log out',
    },
    hero: {
      badge: 'AI-Powered CV Platform',
      headline: 'Create a professional CV that gets noticed.',
      subheadline:
        'Build a beautiful, job-ready resume in minutes. Choose a template, tell your story, and download your CV.',
      primaryCta: 'Create my CV',
      secondaryCta: 'Explore templates',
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
      login: 'Kirish',
      getStarted: 'Boshlash',
      dashboard: 'Boshqaruv paneli',
      logout: 'Chiqish',
    },
    hero: {
      badge: 'AI asosidagi CV platformasi',
      headline: 'E’tiborni tortadigan professional CV yarating.',
      subheadline:
        'Bir necha daqiqada chiroyli va ishga tayyor rezyume tuzing. Shablon tanlang, tajribangizni kiriting va PDF yuklab oling.',
      primaryCta: 'CV yaratish',
      secondaryCta: 'Shablonlarni ko‘rish',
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
} as const;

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

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<UiLocale>('en');

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('rf_ui_locale') : null;
    if (saved === 'en' || saved === 'uz') {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = (next: UiLocale) => {
    setLocaleState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('rf_ui_locale', next);
    }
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
