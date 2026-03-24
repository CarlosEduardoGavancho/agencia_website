import type { Metadata } from 'next';
import { Playfair_Display, Lato } from 'next/font/google';
import { I18nProvider } from '@/contexts/I18nContext';
import { getDictionary, locales, defaultLocale, type Locale } from '@/lib/i18n';
import '../globals.css';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' });
const lato = Lato({ subsets: ['latin'], weight: ['300','400','700','900'], variable: '--font-lato', display: 'swap' });

export const metadata: Metadata = {
  title: 'Machu Picchu Andean Trip — Agencia de Viajes y Turismo en Cusco',
  description: 'Official guided tours in Cusco, Machu Picchu, Sacred Valley, Rainbow Mountain and more.',
};

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = locales.includes(raw as Locale) ? raw : defaultLocale;
  const dictionary = getDictionary(locale);

  return (
    <html lang={locale} className={`${playfair.variable} ${lato.variable}`}>
      <body className="font-lato bg-[#f4e4ca] text-[#2a2d32] antialiased">
        <I18nProvider dictionary={dictionary} locale={locale}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
