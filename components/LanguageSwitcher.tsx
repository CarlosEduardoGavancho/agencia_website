"use client";
import { useRouter } from 'next/navigation';

const LANGS = [
  { code: 'en', label: 'EN', flag: '🇺🇸' },
  { code: 'es', label: 'ES', flag: '🇵🇪' },
  { code: 'pt', label: 'PT', flag: '🇧🇷' },
];

export default function LanguageSwitcher({ locale, compact = false }: { locale: string; compact?: boolean }) {
  const router = useRouter();
  const change = (code: string) => {
    document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=31536000`;
    router.push(`/${code}`);
  };
  if (compact) return (
    <select value={locale} onChange={e => change(e.target.value)}
      className="bg-[#2a2d32] text-[#f4e4ca] text-xs border border-[#f4e4ca]/30 rounded px-1.5 py-1 outline-none cursor-pointer">
      {LANGS.map(l => <option key={l.code} value={l.code}>{l.flag} {l.label}</option>)}
    </select>
  );
  return (
    <div className="flex gap-1">
      {LANGS.map(l => (
        <button key={l.code} onClick={() => change(l.code)}
          className={`text-xs font-semibold px-2 py-1 rounded transition-all ${locale === l.code ? 'bg-[#6e7049] text-[#f4e4ca]' : 'text-[#f4e4ca]/60 hover:text-[#f4e4ca]'}`}>
          {l.label}
        </button>
      ))}
    </div>
  );
}
