import { createContext, useContext, useState, type ReactNode } from 'react';

export type UiLanguage = 'id' | 'en';

type LanguageCtx = {
  language: UiLanguage;
  setLanguage: (lang: UiLanguage) => void;
  t: (idText: string, enText: string) => string;
};

const LanguageContext = createContext<LanguageCtx>({
  language: 'id',
  setLanguage: () => {},
  t: (idText) => idText,
});

export function LanguageProvider({
  initial = 'id',
  children,
}: {
  initial?: UiLanguage;
  children: ReactNode;
}) {
  const [language, setLanguage] = useState<UiLanguage>(initial);
  const t = (idText: string, enText: string) => (language === 'en' ? enText : idText);
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageCtx {
  return useContext(LanguageContext);
}
