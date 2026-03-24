import en from '../messages/en.json';
import es from '../messages/es.json';
import pt from '../messages/pt.json';

export type Locale = 'en' | 'es' | 'pt';
export const locales: Locale[] = ['en', 'es', 'pt'];
export const defaultLocale: Locale = 'en';

const dicts: Record<string, any> = { en, es, pt };

export function getDictionary(locale: string): Record<string, any> {
  return dicts[locale] ?? dicts.en;
}
