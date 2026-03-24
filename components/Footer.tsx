"use client";
import { Instagram, Facebook } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import Image from 'next/image';
import type { Settings } from '@/lib/settings';

export default function Footer({ settings }: { settings: Settings }) {
  const { t } = useI18n();

  const infoLinks = [
    { label: t('footer.infoLinks[0]'), href: '#faq' },
    { label: t('footer.infoLinks[1]'), href: '#faq' },
    { label: t('footer.infoLinks[2]'), href: '#faq' },
    { label: t('footer.infoLinks[3]'), href: '#faq' },
    { label: t('footer.infoLinks[4]'), href: '#faq' },
  ];

  const infoLabels: string[] = t('footer.infoLinks');

  const infoAnchors = [
    { href: '#faq' },
    { href: '#faq' },
    { href: '#faq' },
    { href: '#faq' },
    { href: '#faq' },
  ];

  return (
    <footer className="bg-[#2a2d32] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">

          {/* Columna 1 — Logo + descripción */}
          <div>
            <div className="mb-4">
              <Image
                src="/logo.webp"
                alt="Machu Picchu Andean Trip"
                width={200} height={70}
                className="h-16 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-[#f4e4ca]/50 font-lato text-sm leading-relaxed mb-3 max-w-xs">
              {t('footer.description')}
            </p>
            <p className="text-[#f4e4ca]/40 font-lato text-xs mb-5">
              {t('footer.reservations')}{' '}
                
                <a href={`tel:+51${settings.agencyPhone1.replace(/\s/g, '')}`}
                className="text-[#894c2d] hover:text-[#f4e4ca] transition-colors">
                {settings.agencyPhone1}
              </a>
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com"
                target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#f4e4ca]/10 hover:bg-[#894c2d] flex items-center justify-center transition-colors">
                <Facebook size={16} className="text-[#f4e4ca]/70" />
              </a>
              <a href="https://www.instagram.com"
                target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#f4e4ca]/10 hover:bg-[#894c2d] flex items-center justify-center transition-colors">
                <Instagram size={16} className="text-[#f4e4ca]/70" />
              </a>
            </div>
          </div>

          {/* Columna 2 — Información */}
          <div>
            <h4 className="font-lato font-semibold text-[#f4e4ca] text-sm tracking-wider uppercase mb-5">
              {t('footer.info')}
            </h4>
            <ul className="space-y-3">
              {(infoLabels as string[]).map((label, i) => (
                <li key={label}>
                  
                    <a href="#faq"
                    className="text-[#f4e4ca]/50 hover:text-[#f4e4ca] font-lato text-sm transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 — Contacto */}
          <div>
            <h4 className="font-lato font-semibold text-[#f4e4ca] text-sm tracking-wider uppercase mb-5">
              {t('footer.contact')}
            </h4>
            <ul className="space-y-3">
              <li>
                <a href={`tel:+51${settings.agencyPhone1.replace(/\s/g, '')}`}
                  className="text-[#f4e4ca]/50 hover:text-[#f4e4ca] font-lato text-sm transition-colors">
                  {settings.agencyPhone1}
                </a>
              </li>
              <li>
                <a href={`tel:+51${settings.agencyPhone2.replace(/\s/g, '')}`}
                  className="text-[#f4e4ca]/50 hover:text-[#f4e4ca] font-lato text-sm transition-colors">
                  {settings.agencyPhone2}
                </a>
              </li>
              <li>
                <a href={`mailto:${settings.agencyEmail}`}
                  className="text-[#f4e4ca]/50 hover:text-[#f4e4ca] font-lato text-sm transition-colors">
                  {settings.agencyEmail}
                </a>
              </li>
              <li>
                <a href="#contact"
                  className="text-[#f4e4ca]/50 hover:text-[#f4e4ca] font-lato text-sm transition-colors">
                  {t('contact.locationValue')}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#f4e4ca]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#f4e4ca]/30 font-lato text-xs">{t('footer.copyright')}</p>
          <a href={`mailto:${settings.agencyEmail}`}
            className="text-[#f4e4ca]/30 hover:text-[#f4e4ca]/60 font-lato text-xs transition-colors">
            {settings.agencyEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}