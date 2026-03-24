"use client";
import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import Image from 'next/image';
import BookingModal from './BookingModal';
import type { GalleryItem } from '@/lib/gallery';
import type { Tour } from './TourCard';

export default function GallerySection({ items, tours }: { items: GalleryItem[]; tours: Tour[] }) {
  const { t } = useI18n();
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  const openBooking = (tourId: string) => {
    const tour = tours.find(t => t.id === tourId);
    if (tour) setSelectedTour(tour);
  };

  return (
    <>
      <section className="py-20 bg-[#2a2d32]" id="experiences">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-[#894c2d] text-xs font-lato font-semibold tracking-[0.25em] uppercase">
              {t('gallery.sectionLabel')}
            </span>
            <h2 className="font-playfair text-[#f4e4ca] text-4xl sm:text-5xl font-bold mt-2 mb-4">
              {t('gallery.title')}
            </h2>
            <p className="text-[#f4e4ca]/50 font-lato text-base max-w-lg mx-auto">
              {t('gallery.subtitle')}
            </p>
          </div>

          {/* Desktop mosaico */}
            <div className="hidden md:flex flex-col gap-3">
              {/* Fila 1 — 2 imágenes grandes */}
              <div className="grid grid-cols-2 gap-3 h-72">
                {items.slice(0, 2).map((item) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    onBook={() => openBooking(item.tourId)}
                    bookLabel={t('gallery.bookTour')}
                  />
                ))}
              </div>
              {/* Fila 2 — 3 imágenes pequeñas */}
              <div className="grid grid-cols-3 gap-3 h-56">
                {items.slice(2, 5).map((item) => (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    onBook={() => openBooking(item.tourId)}
                    bookLabel={t('gallery.bookTour')}
                  />
                ))}
              </div>
            </div>

          {/* Mobile scroll horizontal */}
          <div className="md:hidden flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2">
            {items.map(item => (
              <div key={item.id} className="snap-start flex-shrink-0 w-64 h-80">
                <GalleryCard
                  item={item}
                  onBook={() => openBooking(item.tourId)}
                  bookLabel={t('gallery.bookTour')}
                />
              </div>
            ))}
          </div>

          {/* CTA bottom */}
          <div className="text-center mt-10">
            <a href="#contact"
              className="inline-flex items-center gap-2 border border-[#f4e4ca]/20 hover:border-[#f4e4ca]/50 text-[#f4e4ca]/70 hover:text-[#f4e4ca] font-lato font-semibold tracking-wider uppercase px-6 py-3 rounded-xl transition-all text-sm">
              {t('gallery.viewAll')} →
            </a>
          </div>
        </div>
      </section>

      {selectedTour && (
        <BookingModal tour={selectedTour} onClose={() => setSelectedTour(null)} />
      )}
    </>
  );
}

function GalleryCard({ item, className = '', onBook, bookLabel }: {
  item: GalleryItem;
  className?: string;
  onBook: () => void;
  bookLabel: string;
}) {
  return (
    <div className={`relative rounded-2xl overflow-hidden group h-full ${className}`}>
      {item.type === 'video' ? (
        <video
          src={item.src}
          poster={item.poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />
      ) : (
        <Image
          src={item.src}
          alt={item.tour}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width:768px) 256px, 600px"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Tour label + book button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none">
        <p className="text-white font-lato text-xs uppercase tracking-wider mb-2 opacity-80">{item.tour}</p>
        <button
          onClick={(e) => { e.stopPropagation(); onBook(); }}
          className="pointer-events-auto flex items-center gap-1.5 bg-[#894c2d] hover:bg-[#6e3a22] text-white text-xs font-lato font-semibold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 duration-200">
          <Calendar size={12} /> {bookLabel}
        </button>
      </div>
    </div>
  );
}