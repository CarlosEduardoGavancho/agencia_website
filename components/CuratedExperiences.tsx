"use client";
import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import TourCard, { type Tour } from './TourCard';
import type { Settings } from '@/lib/settings';

export default function CuratedExperiences({ tours, settings, locale }: { tours: Tour[]; settings: Settings; locale: string }) {
  const { t } = useI18n();
  const [cat, setCat] = useState('All');
  const [dur, setDur] = useState('All');
  const [sort, setSort] = useState('popular');

  const filtered = tours
    .filter(t2 => (cat==='All'||t2.difficulty===cat) && (dur==='All'||t2.durationType===dur))
    .sort((a,b) => sort==='price-asc' ? a.priceSoles-b.priceSoles : sort==='price-desc' ? b.priceSoles-a.priceSoles : 0);

  return (
    <section className="py-20 bg-white" id="experiences">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[#894c2d] text-xs font-lato font-semibold tracking-[0.25em] uppercase">{t('tours.sectionLabel')}</span>
            <h2 className="font-playfair text-[#2a2d32] text-4xl sm:text-5xl font-bold mt-1 mb-2">{t('tours.title')}</h2>
            <p className="text-[#87908f] font-lato text-base max-w-lg">{t('tours.subtitle')}</p>
          </div>
          {settings.showPrices && (
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={15} className="text-[#87908f]" />
              <select value={sort} onChange={e => setSort(e.target.value)}
                className="text-sm font-lato text-[#2a2d32] border border-[#87908f]/30 rounded-lg px-3 py-2 bg-transparent outline-none focus:border-[#894c2d]">
                <option value="popular">{t('tours.sortPopular')}</option>
                <option value="price-asc">{t('tours.sortPriceAsc')}</option>
                <option value="price-desc">{t('tours.sortPriceDesc')}</option>
              </select>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[#87908f] font-lato text-xs font-semibold uppercase tracking-widest">
              {t('tours.filterLabelDifficulty')}
            </span>
            {[['All',t('tours.filterAll')],['Easy',t('tours.filterEasy')],['Moderate',t('tours.filterModerate')],['Challenging',t('tours.filterChallenging')]].map(([k,l]) => (
              <button key={k} onClick={() => setCat(k)}
                className={`px-4 py-2 rounded-full text-sm font-lato font-semibold transition-all ${cat===k ? 'bg-[#2a2d32] text-[#f4e4ca]' : 'bg-[#f4e4ca] text-[#87908f] hover:text-[#2a2d32]'}`}>{l}</button>
            ))}
          </div>

          <div className="w-px h-6 bg-[#87908f]/20 hidden sm:block" />

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[#87908f] font-lato text-xs font-semibold uppercase tracking-widest">
              {t('tours.filterLabelDuration')}
            </span>
            {[['All',t('tours.allDurations')],['fullday',t('tours.fullDay')],['halfday',t('tours.halfDay')]].map(([k,l]) => (
              <button key={k} onClick={() => setDur(k)}
                className={`px-4 py-2 rounded-full text-sm font-lato font-semibold transition-all ${dur===k ? 'bg-[#6e7049] text-[#f4e4ca]' : 'bg-[#f4e4ca] text-[#87908f] hover:text-[#2a2d32]'}`}>{l}</button>
            ))}
          </div>
        </div>

        {/* Boleto notice */}
        <div className="bg-[#f4e4ca] border border-[#6e7049]/30 rounded-xl px-5 py-3.5 mb-8 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#6e7049]" />
            <p className="font-lato font-semibold text-[#413d24] text-sm">{t('tours.boletoTitle')}</p>
          </div>
          <p className="text-[#87908f] font-lato text-sm flex-1">{t('tours.boletoDesc')}</p>
          {settings.showPrices && (
            <div className="flex gap-2 flex-shrink-0">
              <span className="bg-[#413d24] text-[#f4e4ca] text-xs font-bold px-2.5 py-1 rounded-full">{t('tours.boletoNational')}</span>
              <span className="bg-[#894c2d] text-[#f4e4ca] text-xs font-bold px-2.5 py-1 rounded-full">{t('tours.boletoForeign')}</span>
            </div>
          )}
        </div>

        {/* Cards */}
        <div className="relative">
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2">
            {filtered.map(tour => (
              <div key={tour.id} className="snap-start flex-shrink-0 w-72 md:w-auto">
                <TourCard tour={tour} showPrices={settings.showPrices} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WaIcon() {
  return <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/></svg>;
}
