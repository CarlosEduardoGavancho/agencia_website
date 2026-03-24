import { getSettings } from '@/lib/settings';
import { getTours } from '@/lib/tours';
import { locales, defaultLocale, type Locale } from '@/lib/i18n';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import CuratedExperiences from '@/components/CuratedExperiences';
import { getGallery } from '@/lib/gallery';
import GallerySection from '@/components/GallerySection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppFAB from '@/components/WhatsAppFAB';
import ScrollToTop from '@/components/ScrollToTop';

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = locales.includes(raw as Locale) ? raw : defaultLocale;
  const settings = getSettings();
  const gallery = getGallery();
  const tours = getTours().filter(t => t.visible);
  return (
    <main>
      <Navbar locale={locale} />
      <HeroSection />
      <AboutSection />
      <GallerySection items={gallery} tours={tours} />
      <CuratedExperiences tours={tours} settings={settings} locale={locale} />
      <FAQSection />
      <ContactSection settings={settings} />
      <Footer settings={settings} />
      <WhatsAppFAB phone={settings.agencyWhatsApp} locale={locale} />
      <ScrollToTop />
    </main>
  );
}
