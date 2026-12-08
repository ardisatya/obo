import {createContext,useContext,useMemo,type ReactNode} from 'react';
import type {AppLanguage} from './shared';

const translations=(language:AppLanguage)=>({
  language,
  locale:language==='en'?'en-US':'id-ID',
  t:(indonesian:string,english:string)=>language==='en'?english:indonesian,
});
const LanguageContext=createContext(translations('id'));

export function LanguageProvider({language,children}:{language:AppLanguage;children:ReactNode}){
  const value=useMemo(()=>translations(language),[language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage=()=>useContext(LanguageContext);
export {translations};
