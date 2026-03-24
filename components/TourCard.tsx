"use client";
import { Clock, Users, MapPin, Heart, Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '@/contexts/I18nContext';
import Image from 'next/image';
import BookingModal from './BookingModal';

export type Tour = {
  id: string; title: Record<string,string>; description: Record<string,string>;
  location: string; duration: Record<string,string>; durationType: string;
  priceSoles: number; priceUSD: number | null;
  difficulty: string;
  image: string; includes: Record<string,string[]>; visible: boolean;
};

const diffColors: Record<string,string> = {
  Easy:'bg-emerald-100 text-emerald-700', Moderate:'bg-amber-100 text-amber-700', Challenging:'bg-red-100 text-red-700'
};

export default function TourCard({ tour, showPrices }: { tour: Tour; showPrices: boolean }) {
  const { t, locale } = useI18n();
  const [liked, setLiked] = useState(false);
  const [showIncludes, setShowIncludes] = useState(false);
  const [booking, setBooking] = useState(false);

  const title = tour.title[locale] || tour.title.en;
  const duration = tour.duration[locale] || tour.duration.en;
  const includes: string[] = tour.includes[locale] || tour.includes.en;
  const diffLabel = t(`tours.difficulty.${tour.difficulty}`);

  return (
    <>
      <div className="bg-white rounded-2xl overflow-hidden shadow-md card-hover group flex-shrink-0 w-72 md:w-auto flex flex-col">
        <div className="relative h-44 overflow-hidden">
          <Image src={tour.image} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width:768px) 288px, 33vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1">
            <Clock size={11} className="text-white/80" />
            <span className="text-white text-xs font-lato">{duration}</span>
          </div>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-playfair text-[#2a2d32] font-bold text-sm leading-snug flex-1">{title}</h3>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${diffColors[tour.difficulty]}`}>{diffLabel}</span>
          </div>
          <div className="flex items-start gap-1 mb-3">
            <MapPin size={11} className="text-[#894c2d] mt-0.5 flex-shrink-0" />
            <span className="text-[#87908f] font-lato text-xs leading-snug">{tour.location}</span>
          </div>

          <div className="flex items-center gap-3 mb-3 pb-3 border-b border-[#f4e4ca]">
            {showPrices ? (
              <>
                <div>
                  <span className="font-playfair text-[#2a2d32] font-bold text-lg">S/ {tour.priceSoles}</span>
                  <span className="text-[#87908f] font-lato text-xs ml-1">{t('tours.national')}</span>
                </div>
                {tour.priceUSD && (
                  <div className="bg-[#f4e4ca] rounded-lg px-2 py-0.5">
                    <span className="font-lato text-[#413d24] font-bold text-sm">USD {tour.priceUSD}</span>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center justify-between w-full">
                <span className="text-[#894c2d] font-lato text-xs font-semibold italic">{t('tours.hiddenPriceNote')}</span>
              </div>
            )}
          </div>

          <button onClick={() => setShowIncludes(!showIncludes)} className="flex items-center justify-between w-full text-left mb-2">
            <span className="text-[#6e7049] font-lato text-xs font-semibold uppercase tracking-wider">{t('tours.includes')}</span>
            <ChevronDown size={14} className={`text-[#87908f] transition-transform ${showIncludes ? 'rotate-180' : ''}`} />
          </button>
          {showIncludes && (
            <ul className="space-y-1 mb-3">
              {includes.map((item, i) => (
                <li key={i} className="flex items-start gap-1.5 text-[#87908f] font-lato text-xs leading-snug">
                  <Check size={10} className="text-[#6e7049] mt-0.5 flex-shrink-0" />{item}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-1">
            <button onClick={() => setBooking(true)}
              className="w-full bg-[#2a2d32] hover:bg-[#894c2d] text-[#f4e4ca] text-xs font-lato font-semibold uppercase tracking-wider py-2.5 rounded-lg transition-colors">
              {t('tours.bookBtn')}
            </button>
          </div>
        </div>
      </div>
      {booking && <BookingModal tour={tour} onClose={() => setBooking(false)} />}
    </>
  );
}
