"use client";
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';

export default function FAQSection() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  const items: Array<{q:string;a:string}> = t('faq.items');

  return (
    <section className="py-20 bg-[#f4e4ca]" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#894c2d] text-xs font-lato font-semibold tracking-[0.25em] uppercase">{t('faq.sectionLabel')}</span>
          <h2 className="font-playfair text-[#2a2d32] text-4xl sm:text-5xl font-bold mt-2 mb-4">{t('faq.title')}</h2>
          <p className="text-[#87908f] font-lato text-base">
            {t('faq.subtitle')}{' '}
            <a href="#contact" className="text-[#894c2d] hover:underline">{t('faq.contactLink')}</a>
          </p>
        </div>
        <div className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`border rounded-2xl overflow-hidden transition-all ${isOpen ? 'border-[#894c2d]/40 bg-white shadow-md' : 'border-[#87908f]/20 bg-white/50'}`}>
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                  <span className={`font-lato font-semibold text-base transition-colors ${isOpen ? 'text-[#894c2d]' : 'text-[#2a2d32]'}`}>{item.q}</span>
                  <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-[#894c2d]' : 'bg-[#f4e4ca] border border-[#87908f]/20'}`}>
                    {isOpen ? <Minus size={13} className="text-white" /> : <Plus size={13} className="text-[#87908f]" />}
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <p className="px-6 pb-6 font-lato text-[#87908f] text-sm leading-relaxed">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
