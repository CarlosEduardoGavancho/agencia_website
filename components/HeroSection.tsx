"use client";
import { ChevronDown, MapPin } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import Image from 'next/image';

export default function HeroSection() {
  const { t } = useI18n();

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">

      {/* Imagen de fondo */}
      <Image
        src="/hero.webp"
        alt="Machu Picchu Andean Trip"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a2d32]/50 to-[#413d24]/60 z-10" />

      {/* Degradado inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f4e4ca] to-transparent z-20" />

      {/* Contenido */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto py-20">
        <div className="inline-flex items-center gap-2 bg-[#894c2d]/25 backdrop-blur-sm border border-[#894c2d]/40 rounded-full px-4 py-1.5 mb-6">
          <MapPin size={12} className="text-[#f4e4ca]" />
          <span className="text-[#f4e4ca]/90 text-xs font-lato tracking-[0.2em] uppercase">{t('hero.badge')}</span>
        </div>

        <h1 className="font-playfair text-[#f4e4ca] text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] mb-6 animate-fade-up">
          {t('hero.title1')}<br />
          <span className="italic text-[#f4e4ca]/90">{t('hero.title2')}</span><br />
          {t('hero.title3')}
        </h1>

        <p className="text-[#f4e4ca]/75 font-lato text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10 animate-fade-up delay-200">
          {t('hero.subtitle')}
        </p>

        <div className="flex justify-center animate-fade-up delay-400">
          <a href="#experiences"
            className="bg-[#894c2d] hover:bg-[#6e3a22] text-[#f4e4ca] font-lato font-semibold tracking-wider uppercase px-10 py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-[#894c2d]/40 text-sm">
            {t('hero.cta')}
          </a>
        </div>
      </div>

      {/* Flecha */}
      <a href="#experiences" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown size={36} className="text-[#f4e4ca]/70 hover:text-[#f4e4ca] transition-colors" />
      </a>

    </section>
  );
}