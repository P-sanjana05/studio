'use client';

import { createContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { translations, languages, LanguageCode } from '@/lib/i18n';
import { useAuth } from '@/hooks/use-auth';

interface TranslationContextType {
  language: LanguageCode;
  setLanguage: (language: LanguageCode) => void;
  t: (key: string) => string;
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const TranslationProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<LanguageCode>('en');
  const { user } = useAuth();
  
  useEffect(() => {
    if (user?.language) {
      setLanguageState(user.language);
    }
  }, [user]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
  };

  const t = useCallback((key: string): string => {
    return translations[language][key] || key;
  }, [language]);

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};
