'use client';
import { useStudio } from '@/components/Studio';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import type { Locale, LocalizedText } from '@/data/site';
import { DICTIONARY } from '@/data/translations';

interface LanguageContextValue {
  locale: Locale;
  isRTL: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: (typeof DICTIONARY)['en'] | (typeof DICTIONARY)['ar'];
  pick: (item: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'kad_locale';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { DICTIONARY } = useStudio();
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const urlLang = params.get('lang');
        if (urlLang === 'ar' || urlLang === 'en') {
          setLocaleState(urlLang);
          window.localStorage.setItem(STORAGE_KEY, urlLang);
          return;
        }
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === 'ar' || saved === 'en') {
          setLocaleState(saved);
        }
      } catch {
        // Ignore storage access restrictions
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write restrictions
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === 'en' ? 'ar' : 'en';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write restrictions
      }
      return next;
    });
  }, []);

  const pick = useCallback(
    (item: LocalizedText) => (locale === 'ar' ? item.ar : item.en),
    [locale]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      isRTL: locale === 'ar',
      setLocale,
      toggleLocale,
      t: DICTIONARY[locale],
      pick,
    }),
    [locale, setLocale, toggleLocale, pick, DICTIONARY]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
