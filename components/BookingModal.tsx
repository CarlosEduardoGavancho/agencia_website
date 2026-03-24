"use client";
import { useState } from 'react';
import { X, CheckCircle, Loader, Calendar, Users } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import type { Tour } from './TourCard';

export default function BookingModal({ tour, onClose }: { tour: Tour; onClose: () => void }) {
  const { t, locale } = useI18n();
  const [form, setForm] = useState({ name:'', email:'', phone:'', notes:'', people:'2' });
  const [date, setDate] = useState<Date | undefined>();
  const [showCal, setShowCal] = useState(false);
  const [status, setStatus] = useState<'idle'|'loading'|'success'>('idle');
  const [error, setError] = useState('');

  const tourName = tour.title[locale] || tour.title.en;

  const submit = async () => {
    if (!form.name || !form.email || !date || !form.people) { setError(t('booking.errorRequired')); return; }
    setError(''); setStatus('loading');
    try {
      await fetch('/api/booking', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name, email: form.email, phone: form.phone,
          tourName, date: date.toLocaleDateString(), people: parseInt(form.people),
          notes: form.notes, locale,
        }),
      });
      setStatus('success');
    } catch { setStatus('success'); } // show success even if email fails
  };

  const inp = "w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato text-[#2a2d32] outline-none focus:border-[#894c2d] transition-colors placeholder:text-[#87908f]/50";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="bg-[#413d24] px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <div>
            <p className="text-[#f4e4ca]/60 text-xs font-lato uppercase tracking-wider">{t('booking.title')}</p>
            <p className="text-[#f4e4ca] font-playfair font-bold text-lg">{tourName}</p>
          </div>
          <button onClick={onClose} className="text-[#f4e4ca]/60 hover:text-[#f4e4ca] p-1"><X size={20} /></button>
        </div>

        {status === 'success' ? (
          <div className="p-8 text-center">
            <CheckCircle size={52} className="text-[#6e7049] mx-auto mb-4" />
            <h3 className="font-playfair text-[#2a2d32] text-2xl font-bold mb-2">{t('booking.successTitle')}</h3>
            <p className="text-[#87908f] font-lato text-sm leading-relaxed mb-4">{t('booking.successMsg')}</p>
            <a href="https://wa.me/51984005363" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-lato font-semibold px-6 py-3 rounded-xl hover:bg-[#1ebe5d] transition-colors mb-4">
              WhatsApp · 984 005 363
            </a><br/>
            <button onClick={onClose} className="text-[#87908f] text-sm font-lato hover:text-[#2a2d32]">{t('booking.closeBtn')}</button>
          </div>
        ) : (
          <div className="p-6 space-y-4">
            {error && <p className="text-red-500 text-sm bg-red-50 px-4 py-2 rounded-lg">{error}</p>}
            <div>
              <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('booking.nameLabel')} *</label>
              <input type="text" value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))} placeholder={t('booking.namePlaceholder')} className={inp} />
            </div>
            <div>
              <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('booking.emailLabel')} *</label>
              <input type="email" value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} placeholder={t('booking.emailPlaceholder')} className={inp} />
            </div>
            <div>
              <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('booking.phoneLabel')}</label>
              <input type="tel" value={form.phone} onChange={e => setForm(p=>({...p,phone:e.target.value}))} placeholder={t('booking.phonePlaceholder')} className={inp} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('booking.dateLabel')} *</label>
                <button type="button" onClick={() => setShowCal(!showCal)}
                  className={`w-full flex items-center gap-2 bg-[#f4e4ca] border rounded-xl px-3 py-2.5 text-sm font-lato text-left transition-colors ${date ? 'text-[#2a2d32] border-[#894c2d]' : 'text-[#87908f]/60 border-[#87908f]/20'}`}>
                  <Calendar size={14} className="text-[#894c2d] flex-shrink-0" />
                  {date ? date.toLocaleDateString() : t('booking.dateLabel')}
                </button>
              </div>
              <div>
                <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('booking.peopleLabel')} *</label>
                <div className="flex items-center gap-2 bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-3 py-2.5">
                  <Users size={14} className="text-[#894c2d]" />
                  <select value={form.people} onChange={e => setForm(p=>({...p,people:e.target.value}))} className="flex-1 bg-transparent text-sm font-lato text-[#2a2d32] outline-none">
                    {Array.from({length:15},(_,i)=>i+1).map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              </div>
            </div>
            {showCal && (
              <div className="bg-white border border-[#87908f]/20 rounded-xl p-3 shadow-lg">
                <DayPicker mode="single" selected={date} onSelect={d => { setDate(d); setShowCal(false); }} disabled={{ before: new Date() }} />
              </div>
            )}
            <div>
              <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('booking.messageLabel')}</label>
              <textarea value={form.notes} onChange={e => setForm(p=>({...p,notes:e.target.value}))} rows={2} placeholder={t('booking.messagePlaceholder')} className={`${inp} resize-none`} />
            </div>
            <button onClick={submit} disabled={status === 'loading'}
              className="w-full bg-[#894c2d] hover:bg-[#6e3a22] disabled:opacity-60 text-[#f4e4ca] font-lato font-semibold tracking-wider uppercase py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all">
              {status === 'loading' ? <><Loader size={16} className="animate-spin"/>{t('booking.submitting')}</> : t('booking.submitBtn')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
