"use client";
import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import Image from 'next/image';
import { useI18n } from '@/contexts/I18nContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();

  const links = [
    { label: t('nav.experiences'), href: '#experiences' },
    { label: t('nav.reviews'),     href: '#reviews' },
    { label: t('nav.faq'),         href: '#faq' },
    { label: t('nav.contact'),     href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2a2d32] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center h-16">

        {/* Logo + Agency Name */}
        <a href={`/${locale}`} className="flex items-center gap-3 flex-shrink-0">
          <Image src="/logo.webp" alt="Machu Picchu Andean Trip" width={160} height={56} className="h-12 w-auto object-contain brightness-0 invert" />
          <div className="hidden lg:flex flex-col leading-none">
            <span className="font-playfair text-[#f4e4ca] text-sm font-bold tracking-wide">
              MACHU PICCHU
            </span>
            <span className="font-lato text-[#f4e4ca]/50 text-[13px] tracking-[0.2em] uppercase">
              Andean Trip
            </span>
          </div>
        </a>

        {/* Desktop Nav — centered */}
        <nav className="hidden md:flex items-center justify-center gap-6 flex-1">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="text-[#f4e4ca]/80 hover:text-[#f4e4ca] text-xs font-lato tracking-widest uppercase transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-[#894c2d] after:transition-all hover:after:w-full">
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right side: language + book */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <div className="flex items-center gap-1.5 border border-[#f4e4ca]/15 rounded-lg px-2 py-1">
            <Globe size={13} className="text-[#f4e4ca]/50 flex-shrink-0" />
            <LanguageSwitcher locale={locale} />
          </div>
          <a href="https://wa.me/51984005363" target="_blank" rel="noopener noreferrer"
            className="bg-[#894c2d] hover:bg-[#6e3a22] text-[#f4e4ca] text-xs font-lato font-semibold tracking-wider uppercase px-4 py-2 rounded transition-all flex items-center gap-1.5">
            <WaIcon /> {t('nav.book')}
          </a>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-2 ml-auto">
          <div className="flex items-center gap-1 border border-[#f4e4ca]/15 rounded-lg px-1.5 py-1">
            <Globe size={12} className="text-[#f4e4ca]/50" />
            <LanguageSwitcher locale={locale} compact />
          </div>
          <button className="text-[#f4e4ca] p-2" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`md:hidden bg-[#2a2d32] border-t border-[#f4e4ca]/10 overflow-hidden transition-all duration-300 ${open ? 'max-h-80' : 'max-h-0'}`}>
        <nav className="px-6 py-4 flex flex-col gap-1">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="text-[#f4e4ca] text-sm tracking-widest uppercase font-lato py-3 border-b border-[#f4e4ca]/10 hover:text-[#894c2d] transition-colors">
              {l.label}
            </a>
          ))}
          <a href="https://wa.me/51984005363" target="_blank" rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="bg-[#894c2d] text-[#f4e4ca] text-sm font-semibold uppercase px-5 py-3 rounded text-center mt-3">
            {t('nav.book')}
          </a>
        </nav>
      </div>
    </header>
  );
}

function WaIcon() {
  return (
    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
    </svg>
  );
}