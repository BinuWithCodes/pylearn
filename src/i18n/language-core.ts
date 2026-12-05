import { createContext, useContext } from 'react';
import type { BilingualString, Language } from './types';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (pair: BilingualString) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

/** Standalone t() for use outside React components (e.g., in data files) */
export function t(pair: BilingualString, language: Language = 'en'): string {
  return pair[language];
}
