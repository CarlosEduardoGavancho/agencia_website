"use client";
import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, Settings, LogOut, Save, X, Image as ImageIcon, DollarSign, ToggleLeft, ToggleRight, ChevronDown, ChevronUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

type Tour = {
  id: string; title: Record<string,string>; description: Record<string,string>;
  location: string; duration: Record<string,string>; durationType: string;
  priceSoles: number; priceUSD: number | null;
  difficulty: string; badge: Record<string,string> | null; badgeColor: string | null;
  image: string; includes: Record<string,string[]>; visible: boolean;
};

type SiteSettings = {
  showPrices: boolean; showChatbot: boolean; showSatisfactionStats: boolean;
  showAcclimatizationChat: boolean; agencyWhatsApp: string; agencyEmail: string;
  agencyPhone1: string; agencyPhone2: string; facebookPage: string;
};

const EMPTY_TOUR: Omit<Tour, 'id'> = {
  title: { en: '', es: '', pt: '' }, description: { en: '', es: '', pt: '' },
  location: '', duration: { en: 'Full Day', es: 'Full Day', pt: 'Dia Completo' },
  durationType: 'fullday',
  priceSoles: 0, priceUSD: null, difficulty: 'Easy',
  badge: null, badgeColor: null,
  image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=700&q=80',
  includes: { en: [], es: [], pt: [] }, visible: true,
};

export default function AdminDashboard() {
  const router = useRouter();
  const [tours, setTours] = useState<Tour[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [activeTab, setActiveTab] = useState<'tours' | 'settings'>('tours');
  const [editTour, setEditTour] = useState<Tour | null>(null);
  const [isNewTour, setIsNewTour] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [activeLang, setActiveLang] = useState<'en'|'es'|'pt'>('en');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    fetchTours(); fetchSettings();
  }, []);

  const fetchTours = async () => {
    const res = await fetch('/api/admin/tours');
    if (res.status === 401) { router.push('/admin'); return; }
    setTours(await res.json());
  };

  const fetchSettings = async () => {
    const res = await fetch('/api/admin/settings');
    if (res.ok) setSettings(await res.json());
  };

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    document.cookie = 'admin_token=; path=/; max-age=0';
    router.push('/admin');
  };

  const toggleVisibility = async (tour: Tour) => {
    const updated = { ...tour, visible: !tour.visible };
    await fetch('/api/admin/tours', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(updated) });
    setTours(prev => prev.map(t => t.id === tour.id ? updated : t));
  };

  const deleteTour = async (id: string) => {
    await fetch('/api/admin/tours', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    setTours(prev => prev.filter(t => t.id !== id));
    setDeleteConfirm(null);
  };

  const openEdit = (tour: Tour) => { setEditTour({ ...tour }); setIsNewTour(false); setActiveLang('en'); };
  const openNew = () => { setEditTour({ ...EMPTY_TOUR, id: '' }); setIsNewTour(true); setActiveLang('en'); };

  const saveTour = async () => {
    if (!editTour) return;
    setSaving(true);
    const method = isNewTour ? 'POST' : 'PUT';
    const res = await fetch('/api/admin/tours', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editTour) });
    const saved = await res.json();
    if (isNewTour) setTours(prev => [...prev, saved]);
    else setTours(prev => prev.map(t => t.id === saved.id ? saved : t));
    setEditTour(null);
    setSaving(false);
  };

  const saveSettings = async () => {
    if (!settings) return;
    setSavingSettings(true);
    await fetch('/api/admin/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settings) });
    setSavingSettings(false);
  };

  const toggleSetting = (key: keyof SiteSettings) => {
    if (!settings) return;
    setSettings(prev => prev ? { ...prev, [key]: !prev[key as keyof typeof prev] } : prev);
  };

  const updateTourField = (field: string, value: any) => {
    if (!editTour) return;
    if (['title', 'description', 'duration'].includes(field)) {
      setEditTour(prev => prev ? { ...prev, [field]: { ...(prev as any)[field], [activeLang]: value } } : prev);
    } else {
      setEditTour(prev => prev ? { ...prev, [field]: value } : prev);
    }
  };

  const updateIncludes = (val: string) => {
    if (!editTour) return;
    const arr = val.split('\n').filter(s => s.trim());
    setEditTour(prev => prev ? { ...prev, includes: { ...prev.includes, [activeLang]: arr } } : prev);
  };

  return (
    <div className="min-h-screen bg-[#f4e4ca]">
      {/* Top Nav */}
      <nav className="bg-[#2a2d32] px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <Image src="/logo.webp" alt="Logo" width={120} height={40} className="h-9 w-auto object-contain brightness-0 invert" />
          <span className="text-[#f4e4ca]/60 font-lato text-xs uppercase tracking-widest hidden sm:block">Admin Panel</span>
        </div>
        <div className="flex items-center gap-2">
          <a href="/" target="_blank" className="text-[#f4e4ca]/60 hover:text-[#f4e4ca] font-lato text-sm transition-colors hidden sm:block">View Site</a>
          <button onClick={handleLogout} className="flex items-center gap-1.5 text-[#f4e4ca]/60 hover:text-red-400 font-lato text-sm transition-colors px-3 py-2">
            <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab switcher */}
        <div className="flex gap-2 mb-8">
          <button onClick={() => setActiveTab('tours')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-lato font-semibold text-sm transition-all ${activeTab === 'tours' ? 'bg-[#413d24] text-[#f4e4ca] shadow-md' : 'bg-white text-[#87908f] hover:text-[#2a2d32]'}`}>
            <ImageIcon size={16} /> Tours ({tours.length})
          </button>
          <button onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-lato font-semibold text-sm transition-all ${activeTab === 'settings' ? 'bg-[#413d24] text-[#f4e4ca] shadow-md' : 'bg-white text-[#87908f] hover:text-[#2a2d32]'}`}>
            <Settings size={16} /> Settings
          </button>
        </div>

        {/* ── TOURS TAB ── */}
        {activeTab === 'tours' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-playfair text-[#2a2d32] text-2xl font-bold">Tour Packages</h2>
              <button onClick={openNew} className="flex items-center gap-2 bg-[#894c2d] hover:bg-[#6e3a22] text-[#f4e4ca] font-lato font-semibold text-sm px-5 py-2.5 rounded-xl transition-all">
                <Plus size={16} /> Add Tour
              </button>
            </div>

            <div className="grid gap-4">
              {tours.map(tour => (
                <div key={tour.id} className={`bg-white rounded-2xl shadow-sm border transition-all ${tour.visible ? 'border-[#87908f]/10' : 'border-[#87908f]/10 opacity-60'}`}>
                  <div className="flex items-center gap-4 p-4">
                    <div className="relative w-20 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <Image src={tour.image} alt={tour.title.en} fill className="object-cover" sizes="80px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="font-playfair font-bold text-[#2a2d32] text-base">{tour.title.en}</h3>
                        {!tour.visible && <span className="text-xs bg-[#87908f]/15 text-[#87908f] px-2 py-0.5 rounded-full font-lato">Hidden</span>}
                        <span className={`text-xs px-2 py-0.5 rounded-full font-lato ${tour.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-700' : tour.difficulty === 'Moderate' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>{tour.difficulty}</span>
                      </div>
                      <p className="text-[#87908f] text-xs font-lato truncate">{tour.location}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-[#413d24] font-lato text-sm font-semibold">S/ {tour.priceSoles}</span>
                        {tour.priceUSD && <span className="text-[#87908f] font-lato text-sm">USD {tour.priceUSD}</span>}
                        <span className="text-[#87908f] font-lato text-xs">{tour.duration.en}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button onClick={() => toggleVisibility(tour)} title={tour.visible ? 'Hide' : 'Show'}
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${tour.visible ? 'bg-[#6e7049]/15 text-[#6e7049] hover:bg-[#6e7049]/25' : 'bg-[#87908f]/15 text-[#87908f] hover:bg-[#87908f]/25'}`}>
                        {tour.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                      </button>
                      <button onClick={() => openEdit(tour)} title="Edit"
                        className="w-9 h-9 rounded-xl bg-[#413d24]/10 text-[#413d24] hover:bg-[#413d24]/20 flex items-center justify-center transition-colors">
                        <Pencil size={16} />
                      </button>
                      {deleteConfirm === tour.id ? (
                        <div className="flex items-center gap-1">
                          <button onClick={() => deleteTour(tour.id)} className="px-3 py-1.5 bg-red-500 text-white text-xs font-lato rounded-lg">Delete</button>
                          <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1.5 bg-[#f4e4ca] text-[#87908f] text-xs font-lato rounded-lg">Cancel</button>
                        </div>
                      ) : (
                        <button onClick={() => setDeleteConfirm(tour.id)} title="Delete"
                          className="w-9 h-9 rounded-xl bg-red-50 text-red-400 hover:bg-red-100 flex items-center justify-center transition-colors">
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── SETTINGS TAB ── */}
        {activeTab === 'settings' && settings && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-playfair text-[#2a2d32] text-2xl font-bold">Site Settings</h2>
              <button onClick={saveSettings} disabled={savingSettings}
                className="flex items-center gap-2 bg-[#6e7049] hover:bg-[#555838] text-[#f4e4ca] font-lato font-semibold text-sm px-5 py-2.5 rounded-xl transition-all disabled:opacity-60">
                <Save size={16} /> {savingSettings ? 'Saving...' : 'Save Settings'}
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Visibility Toggles */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#87908f]/10">
                <h3 className="font-playfair font-bold text-[#2a2d32] text-lg mb-5 flex items-center gap-2">
                  <Eye size={18} className="text-[#6e7049]" /> Visibility Controls
                </h3>
                <div className="space-y-4">
                  {[
                    { key: 'showPrices' as keyof SiteSettings, label: 'Show Prices', desc: 'Display prices on tour cards (S/ and USD)', icon: DollarSign },
                    { key: 'showSatisfactionStats' as keyof SiteSettings, label: 'Show Reviews Section', desc: 'Guest testimonials section', icon: Eye },
                  ].map(({ key, label, desc, icon: Icon }) => (
                    <div key={key} className="flex items-start justify-between gap-4 py-3 border-b border-[#f4e4ca] last:border-0">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#f4e4ca] flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon size={14} className="text-[#6e7049]" />
                        </div>
                        <div>
                          <p className="font-lato font-semibold text-[#2a2d32] text-sm">{label}</p>
                          <p className="text-[#87908f] font-lato text-xs">{desc}</p>
                        </div>
                      </div>
                      <button onClick={() => toggleSetting(key)}
                        className={`flex-shrink-0 w-12 h-6 rounded-full transition-all relative ${(settings as any)[key] ? 'bg-[#6e7049]' : 'bg-[#87908f]/30'}`}>
                        <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow ${(settings as any)[key] ? 'left-7' : 'left-1'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#87908f]/10">
                <h3 className="font-playfair font-bold text-[#2a2d32] text-lg mb-5">Agency Contact Info</h3>
                <div className="space-y-4">
                  {[
                    { k: 'agencyWhatsApp', l: 'WhatsApp Number', ph: '51984005363' },
                    { k: 'agencyPhone1', l: 'Phone 1', ph: '984 005 363' },
                    { k: 'agencyPhone2', l: 'Phone 2', ph: '984 972 723' },
                    { k: 'agencyEmail', l: 'Email', ph: 'cubyjuany@hotmail.com' },
                    { k: 'facebookPage', l: 'Facebook Page Name', ph: 'Machupicchu andean trip' },
                  ].map(f => (
                    <div key={f.k}>
                      <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">{f.l}</label>
                      <input type="text" value={(settings as any)[f.k] || ''} onChange={e => setSettings(p => p ? { ...p, [f.k]: e.target.value } : p)}
                        placeholder={f.ph} className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato text-[#2a2d32] outline-none focus:border-[#894c2d] transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── EDIT TOUR MODAL ── */}
      {editTour && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-4">
            {/* Modal Header */}
            <div className="bg-[#413d24] px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div>
                <p className="text-[#f4e4ca]/60 text-xs font-lato uppercase tracking-wider">{isNewTour ? 'Add New Tour' : 'Edit Tour'}</p>
                <p className="text-[#f4e4ca] font-playfair font-bold text-lg">{editTour.title.en || 'New Tour'}</p>
              </div>
              <button onClick={() => setEditTour(null)} className="text-[#f4e4ca]/60 hover:text-[#f4e4ca] p-1"><X size={22} /></button>
            </div>

            <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              {/* Language Tab */}
              <div className="flex gap-1 mb-2">
                {(['en','es','pt'] as const).map(l => (
                  <button key={l} onClick={() => setActiveLang(l)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-lato font-bold uppercase transition-all ${activeLang === l ? 'bg-[#413d24] text-[#f4e4ca]' : 'bg-[#f4e4ca] text-[#87908f]'}`}>
                    {l === 'en' ? 'EN' : l === 'es' ? 'ES' : 'PT'}
                  </button>
                ))}
              </div>

              {/* Title */}
              <div>
                <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Title ({activeLang.toUpperCase()})</label>
                <input value={editTour.title[activeLang] || ''} onChange={e => updateTourField('title', e.target.value)}
                  className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d]" />
              </div>

              {/* Description */}
              <div>
                <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Description ({activeLang.toUpperCase()})</label>
                <textarea value={editTour.description[activeLang] || ''} onChange={e => updateTourField('description', e.target.value)}
                  rows={2} className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d] resize-none" />
              </div>

              {/* Includes */}
              <div>
                <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Includes ({activeLang.toUpperCase()}) — one per line</label>
                <textarea value={(editTour.includes[activeLang] || []).join('\n')} onChange={e => updateIncludes(e.target.value)}
                  rows={4} className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d] resize-none" />
              </div>

              {/* Location */}
              <div>
                <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Location</label>
                <input value={editTour.location} onChange={e => updateTourField('location', e.target.value)}
                  className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d]" />
              </div>

              {/* Image URL */}
              <div>
                <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Image URL</label>
                <input value={editTour.image} onChange={e => updateTourField('image', e.target.value)}
                  className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d]" />
                {editTour.image && (
                  <div className="mt-2 relative h-24 rounded-xl overflow-hidden">
                    <Image src={editTour.image} alt="Preview" fill className="object-cover" sizes="600px" onError={() => {}} />
                  </div>
                )}
              </div>

              {/* Prices */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Price S/</label>
                  <input type="number" value={editTour.priceSoles} onChange={e => updateTourField('priceSoles', parseInt(e.target.value)||0)}
                    className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d]" />
                </div>
                <div>
                  <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Price USD</label>
                  <input type="number" value={editTour.priceUSD || ''} onChange={e => updateTourField('priceUSD', e.target.value ? parseInt(e.target.value) : null)}
                    placeholder="Optional"
                    className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d]" />
                </div>
              </div>

              {/* Difficulty & Duration */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Difficulty</label>
                  <select value={editTour.difficulty} onChange={e => updateTourField('difficulty', e.target.value)}
                    className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d]">
                    <option value="Easy">Easy / Fácil</option>
                    <option value="Moderate">Moderate / Moderado</option>
                    <option value="Challenging">Challenging / Exigente</option>
                  </select>
                </div>
                <div>
                  <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-1.5">Duration Type</label>
                  <select value={editTour.durationType} onChange={e => updateTourField('durationType', e.target.value)}
                    className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-2.5 text-sm font-lato outline-none focus:border-[#894c2d]">
                    <option value="fullday">Full Day</option>
                    <option value="halfday">Half Day / Medio Día</option>
                  </select>
                </div>
              </div>

              {/* Visible toggle */}
              <div className="flex items-center justify-between py-3 bg-[#f4e4ca] rounded-xl px-4">
                <div>
                  <p className="font-lato font-semibold text-[#2a2d32] text-sm">Show on website</p>
                  <p className="text-[#87908f] text-xs font-lato">Toggle to hide/show this tour</p>
                </div>
                <button onClick={() => updateTourField('visible', !editTour.visible)}
                  className={`w-12 h-6 rounded-full transition-all relative ${editTour.visible ? 'bg-[#6e7049]' : 'bg-[#87908f]/30'}`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow ${editTour.visible ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-[#f4e4ca] rounded-b-2xl flex justify-end gap-3">
              <button onClick={() => setEditTour(null)} className="px-5 py-2.5 border border-[#87908f]/30 rounded-xl font-lato text-sm text-[#87908f] hover:text-[#2a2d32] transition-colors">Cancel</button>
              <button onClick={saveTour} disabled={saving}
                className="px-6 py-2.5 bg-[#894c2d] hover:bg-[#6e3a22] text-[#f4e4ca] font-lato font-semibold text-sm rounded-xl flex items-center gap-2 transition-all disabled:opacity-60">
                <Save size={16} /> {saving ? 'Saving...' : 'Save Tour'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
