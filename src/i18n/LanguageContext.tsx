import React, { createContext, useContext, useState } from 'react';

export type Language = 'kh' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: React.Dispatch<React.SetStateAction<Language>>;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('kh');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'kh' ? 'en' : 'kh'));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
