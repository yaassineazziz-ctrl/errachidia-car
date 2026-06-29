import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, translations, Translations } from '../translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Default translations fallback for compile-time safety
const defaultTranslations: Translations = translations.en;

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('rihcar-language');
      if (saved === 'ar' || saved === 'fr' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore localStorage errors
    }
    return 'ar';
  });

  const setLanguage = (lang: Language) => {
    try {
      setLanguageState(lang);
      localStorage.setItem('rihcar-language', lang);
    } catch {
      // Ignore localStorage errors
    }
  };

  useEffect(() => {
    try {
      const dir = language === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.setAttribute('dir', dir);
      document.documentElement.setAttribute('lang', language);

      if (language === 'ar') {
        document.body.style.fontFamily = "'Tajawal', sans-serif";
      } else {
        document.body.style.fontFamily = "'Inter', sans-serif";
      }
    } catch {
      // Ignore errors
    }
  }, [language]);

  // Strict null check with fallback
  const currentTranslations = translations[language] || defaultTranslations;

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: currentTranslations,
    isRTL: language === 'ar',
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
