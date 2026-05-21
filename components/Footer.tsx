'use client';

import { Sparkles } from 'lucide-react';

export default function Footer() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Logo / Tagline Column */}
          <div className="col-span-1 md:col-span-2 text-left">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-indigo-500/10 rounded-xl">
                <Sparkles className="w-5 h-5 text-indigo-400" />
              </div>
              <span className="text-xl font-bold font-heading tracking-tight text-white">
                Bantu<span className="text-indigo-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-slate-450 leading-relaxed max-w-sm">
              Mendemokratisasikan produk-produk berbasis Generative AI canggih murni dalam antarmuka Bahasa Indonesia untuk mendongkrak kesejahteraan jutaan pelaku UMKM di seluruh Nusantara.
            </p>
          </div>

          {/* Quick Nav Column */}
          <div className="text-left col-span-1">
            <h4 className="text-sm font-semibold text-white tracking-widest uppercase mb-4 font-heading">
              Aplikasi Pintar
            </h4>
            <div className="space-y-2 text-sm flex flex-col items-start">
              <button onClick={() => handleScroll('beranda')} className="hover:text-white transition-colors cursor-pointer">Fitur Utama</button>
              <button onClick={() => handleScroll('workbench')} className="hover:text-white transition-colors cursor-pointer font-medium text-indigo-400">Uji Coba AI</button>
              <button onClick={() => handleScroll('tentang')} className="hover:text-white transition-colors cursor-pointer">Tentang BantuAI</button>
            </div>
          </div>

          {/* Social Impact Footnote */}
          <div className="text-left col-span-1">
            <h4 className="text-sm font-semibold text-white tracking-widest uppercase mb-4 font-heading">
              Misi Inklusi
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Didesain tangguh untuk perangkat mobile berspesifikasi rendah, ramah bagi pengguna awam non-teknisi, dan dioptimasi demi memperkuat kemandirian ekonomi digital nasional.
            </p>
          </div>

        </div>

        {/* Divider line */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} BantuAI. Bagian dari IDCamp Developer Challenge.</p>
          <div className="flex gap-6">
            <span className="text-slate-600">Teknologi Terbuka</span>
            <span className="text-slate-600">Ramah Keuangan Mikro</span>
            <span className="text-slate-600">Kedaulatan Ekonomi</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
