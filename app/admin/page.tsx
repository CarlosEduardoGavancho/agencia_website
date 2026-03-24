"use client";
import { useState } from 'react';
import { Mountain, Eye, EyeOff, Loader } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        router.push('/admin/dashboard');
      } else {
        setError('Invalid username or password / Usuario o contraseña incorrectos');
      }
    } catch {
      setError('Connection error. Try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f4e4ca] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-[#413d24] px-8 py-10 text-center">
          <div className="flex justify-center mb-4">
            <Image src="/logo.webp" alt="Machu Picchu Andean Trip" width={160} height={56} className="h-14 w-auto object-contain brightness-0 invert" />
          </div>
          <p className="text-[#f4e4ca]/60 font-lato text-sm tracking-widest uppercase">Admin Panel</p>
        </div>
        <form onSubmit={handleLogin} className="p-8 space-y-5">
          <div>
            <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-2">Username</label>
            <input type="text" value={form.username} onChange={e => setForm(p => ({...p, username: e.target.value}))}
              className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-3 text-sm font-lato text-[#2a2d32] outline-none focus:border-[#894c2d] transition-colors"
              required autoComplete="username" />
          </div>
          <div>
            <label className="text-[#87908f] font-lato text-xs uppercase tracking-wider font-semibold block mb-2">Password</label>
            <div className="relative">
              <input type={showPass ? 'text' : 'password'} value={form.password} onChange={e => setForm(p => ({...p, password: e.target.value}))}
                className="w-full bg-[#f4e4ca] border border-[#87908f]/20 rounded-xl px-4 py-3 pr-12 text-sm font-lato text-[#2a2d32] outline-none focus:border-[#894c2d] transition-colors"
                required autoComplete="current-password" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#87908f] hover:text-[#2a2d32] transition-colors">
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm font-lato bg-red-50 px-4 py-2 rounded-lg">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full bg-[#894c2d] hover:bg-[#6e3a22] disabled:opacity-60 text-[#f4e4ca] font-lato font-semibold tracking-wider uppercase py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all">
            {loading ? <><Loader size={16} className="animate-spin" />Signing in...</> : 'Sign In'}
          </button>
          <p className="text-center text-[#87908f] font-lato text-xs">
            <a href="/" className="hover:text-[#894c2d] transition-colors">← Back to website</a>
          </p>
        </form>
      </div>
    </div>
  );
}
