"use client";
import { createContext, useContext } from 'react';

type Dict = Record<string, any>;
type CtxType = { t: (key: string) => any; locale: string };

const I18nContext = createContext<CtxType>({ t: (k) => k, locale: 'en' });

export function I18nProvider({ children, dictionary, locale }: {
  children: React.ReactNode; dictionary: Dict; locale: string;
}) {
  function t(key: string): any {
    const parts = key.split('.');
    let val: any = dictionary;
    for (const p of parts) {
      if (val == null) return key;
      val = val[p];
    }
    return val ?? key;
  }
  return <I18nContext.Provider value={{ t, locale }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
