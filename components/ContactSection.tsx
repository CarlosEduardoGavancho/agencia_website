"use client";
import { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Send, CheckCircle, Loader } from 'lucide-react';
import { useI18n } from '@/contexts/I18nContext';
import type { Settings } from '@/lib/settings';

const TOURS = ['Full Day Machu Picchu','City Tour Cusco','Sacred Valley','Sacred Valley VIP','Maras & Moray','South Valley','Rainbow Mountain','Humantay Lake','Custom Tour'];

export default function ContactSection({ settings }: { settings: Settings }) {
  const { t, locale } = useI18n();
  const [form, setForm] = useState({ firstName:'',lastName:'',email:'',phone:'',tourInterest:'',travelers:'',message:'' });
  const [status, setStatus] = useState<'idle'|'loading'|'success'>('idle');
  const [emailError, setEmailError] = useState('');
  const ch = (e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>) => setForm(p=>({...p,[e.target.name]:e.target.value}));
  const inp = "w-full bg-white border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato text-[#2a2d32] outline-none focus:border-[#894c2d] transition-colors placeholder:text-[#87908f]/50";
  const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const submit = async () => {
  if (!form.email || !isValidEmail(form.email)) {
      setEmailError(
        locale === 'es' ? 'Por favor ingresa un correo válido.' :
        locale === 'pt' ? 'Por favor insira um e-mail válido.' :
        'Please enter a valid email address.'
      );
      return;
    }
    setEmailError('');
    setStatus('loading');
    await new Promise(r => setTimeout(r, 1500));
    setStatus('success');
  };

  return (
    <section className="py-20 bg-[#f4e4ca]" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#413d24] rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12">
              <span className="text-[#6e7049] text-xs font-lato font-semibold tracking-[0.25em] uppercase">{t('contact.sectionLabel')}</span>
              <h2 className="font-playfair text-[#f4e4ca] text-4xl font-bold mt-2 mb-2">{t('contact.title')}</h2>
              <p className="text-[#f4e4ca]/60 font-lato text-sm leading-relaxed mb-8 max-w-sm">{t('contact.subtitle')}</p>
              <div className="space-y-4 mb-8">
                {[
                  { icon:Phone, label:t('contact.phone1Label'), value:settings.agencyPhone1, href:`tel:+51${settings.agencyPhone1.replace(/\s/g,'')}` },
                  { icon:Phone, label:t('contact.phone2Label'), value:settings.agencyPhone2, href:`tel:+51${settings.agencyPhone2.replace(/\s/g,'')}` },
                  { icon:Mail,  label:t('contact.emailLabel'),  value:settings.agencyEmail,  href:`mailto:${settings.agencyEmail}` },
                  { icon:Facebook, label:t('contact.facebookLabel'), value:settings.facebookPage, href:'https://facebook.com' },
                  { icon:MapPin, label:t('contact.locationLabel'), value:t('contact.locationValue'), href:'#' },
                ].map(({icon:Icon,label,value,href}) => (
                  <a key={label} href={href} target={href.startsWith('http')?'_blank':undefined} rel="noopener noreferrer" className="flex items-start gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-[#6e7049]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#894c2d]/30 transition-colors">
                      <Icon size={16} className="text-[#f4e4ca]/70" />
                    </div>
                    <div>
                      <p className="text-[#f4e4ca]/50 font-lato text-xs uppercase tracking-wider">{label}</p>
                      <p className="text-[#f4e4ca] font-lato text-sm font-medium">{value}</p>
                    </div>
                  </a>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href={`https://wa.me/${settings.agencyWhatsApp}`} target="_blank" rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-lato font-semibold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors">
                  <WaIcon /> {t('contact.whatsappBtn')}
                </a>
                <a href={`mailto:${settings.agencyEmail}`}
                  className="flex-1 border border-[#f4e4ca]/20 hover:border-[#f4e4ca]/40 text-[#f4e4ca] font-lato font-semibold text-sm py-3 px-4 rounded-xl text-center transition-colors">
                  {t('contact.emailBtn')}
                </a>
              </div>
            </div>

            <div className="bg-[#f4e4ca] p-8 lg:p-12">
              <h3 className="font-playfair text-[#2a2d32] text-2xl font-bold mb-6">{t('contact.formTitle')}</h3>
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle size={52} className="text-[#6e7049] mb-4" />
                  <h4 className="font-playfair text-[#2a2d32] text-2xl font-bold mb-2">{t('contact.successTitle')}</h4>
                  <p className="text-[#87908f] font-lato text-sm max-w-xs mb-2">{t('contact.successMsg')}</p>
                  <a href={`https://wa.me/${settings.agencyWhatsApp}`} className="text-[#25D366] font-lato text-sm font-semibold">WhatsApp · {settings.agencyPhone1}</a>
                  <button onClick={() => { setStatus('idle'); setForm({firstName:'',lastName:'',email:'',phone:'',tourInterest:'',travelers:'',message:''}); }} className="mt-4 text-[#894c2d] font-lato text-sm hover:underline">{t('contact.anotherInquiry')}</button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('contact.firstName')}</label><input type="text" name="firstName" value={form.firstName} onChange={ch} placeholder="Ana" className={inp} /></div>
                    <div><label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('contact.lastName')}</label><input type="text" name="lastName" value={form.lastName} onChange={ch} placeholder="García" className={inp} /></div>
                  </div>
                  <div>
                    <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">
                      {t('contact.emailField')}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={e => {
                        ch(e);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="ana@example.com"
                      className={`${inp} ${emailError ? 'border-red-400 focus:border-red-400' : ''}`}
                    />
                    {emailError && (
                      <p className="text-red-500 font-lato text-xs mt-1">{emailError}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('contact.phoneField')}</label><input type="tel" name="phone" value={form.phone} onChange={ch} placeholder="+51 984..." className={inp} /></div>
                    <div><label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('contact.tourField')}</label>
                    <select name="tourInterest" value={form.tourInterest} onChange={ch} className={inp}>
                      <option value="">{t('contact.selectTour')}</option>
                      {TOURS.map(tn => <option key={tn} value={tn}>{tn}</option>)}
                    </select></div>
                  </div>
                  <div><label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{t('contact.messageField')}</label>
                    <textarea name="message" value={form.message} onChange={ch} rows={3} placeholder={t('contact.messagePlaceholder')} className={`${inp} resize-none`} /></div>
                  <button onClick={submit} disabled={status==='loading'||!form.email||!form.firstName ||!form.lastName ||!form.phone}
                    className="w-full bg-[#894c2d] hover:bg-[#6e3a22] disabled:opacity-60 text-[#f4e4ca] font-lato font-semibold tracking-wider uppercase py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all">
                    {status==='loading' ? <><Loader size={16} className="animate-spin"/>{t('contact.submitting')}</> : <><Send size={16}/>{t('contact.submitBtn')}</>}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WaIcon() {
  return <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/></svg>;
}
