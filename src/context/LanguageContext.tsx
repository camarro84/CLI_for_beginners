'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getMessages, SupportedLanguage, translate } from '../lib/i18n';
import { loadLanguage, saveLanguage } from '../lib/storage';

interface LanguageContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string, params?: Record<string, string>) => string;
}

const defaultLanguage: SupportedLanguage = 'en';
const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<SupportedLanguage>(defaultLanguage);

  useEffect(() => {
    const stored = loadLanguage();
    const browser = typeof navigator !== 'undefined' ? navigator.language.slice(0, 2) : 'en';
    const selected = (stored as SupportedLanguage) || (['uk', 'pl', 'ru'].includes(browser) ? (browser as SupportedLanguage) : 'en');
    setLanguageState(selected);
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage: (lang: SupportedLanguage) => {
        setLanguageState(lang);
        saveLanguage(lang);
      },
      t: (key: string, params?: Record<string, string>) => translate(language, key, params),
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
