'use client';

import { ArrowRight, Sparkles, AlertCircle, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="beranda" className="pt-32 pb-16 px-4 md:px-8 bg-gradient-to-b from-indigo-50/40 via-white to-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Left column: Text content */}
        <div className="flex-1 text-left max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100/80 rounded-full text-indigo-700 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            <span>IDCamp Developer Challenge 2026</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-slate-950 leading-[1.1]">
            Demokratisasi Generative AI untuk <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700">UMKM Indonesia</span>
          </h1>

          <p className="mt-6 text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Indonesia memiliki 64 juta+ pelaku UMKM yang menyokong 60% PDB nasional. Namun, baru 12% yang melek digital. 
            <strong className="text-slate-800 font-semibold"> BantuAI</strong> hadir mendemokratisasi teknologi bagi pelaku usaha mikro lewat kecerdasan buatan dalam instruksi bahasa alami yang sederhana.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <button
              onClick={() => handleScroll('workbench')}
              className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 text-white rounded-xl font-semibold text-base hover:bg-indigo-700 shadow-md hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Mulai Uji Coba AI
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll('fitur')}
              className="w-full sm:w-auto px-6 py-3.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold text-base hover:bg-slate-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Pelajari Fitur
            </button>
          </div>

          {/* Social proof facts */}
          <div className="mt-12 pt-8 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-lg">
            <div>
              <span className="block text-2xl font-extrabold text-slate-900 font-heading">64 Juta+</span>
              <span className="text-xs text-slate-500 font-medium">Bahan Sandaran PDB</span>
            </div>
            <div>
              <span className="block text-2xl font-extrabold text-indigo-600 font-heading">Baru 12%</span>
              <span className="text-xs text-slate-500 font-medium">Go-Digital Aktif</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="block text-2xl font-extrabold text-emerald-600 font-heading">100% Free</span>
              <span className="text-xs text-slate-500 font-medium">Tanpa Biaya Lisensi</span>
            </div>
          </div>
        </div>

        {/* Right column: Graphic visualization */}
        <div className="flex-1 w-full max-w-md lg:max-w-xl relative">
          <div className="absolute inset-0 bg-indigo-200/30 rounded-3xl filter blur-3xl -z-10 transform translate-x-4 translate-y-4"></div>
          <div className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-xl relative overflow-hidden">
            
            {/* Header decorator */}
            <div className="flex items-center justify-between border-b border-slate-50 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              </div>
              <span className="text-xs font-mono text-slate-400 bg-slate-50 px-2.5 py-1 rounded-md">BantuAI Engine v1.0</span>
            </div>

            {/* Simulated UI Cards inside Hero */}
            <div className="space-y-4">
              <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100/85">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-1.5 bg-emerald-50 rounded-lg">
                    <ShoppingBag className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">Analisis Penjualan Warung</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  "Pola penjualan menujukkan kenaikan 25% setiap Kamis sore. Kami sarankan restock bahan baku bakso pada Rabu malam."
                </p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Rekomendasi AI</span>
                  <span className="text-[9px] font-mono text-slate-400">98% keyakinan</span>
                </div>
              </div>

              <div className="p-4 bg-indigo-50/40 rounded-xl border border-indigo-100/50">
                <div className="flex items-center gap-2.5 mb-2">
                  <AlertCircle className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-indigo-950">Solusi Hambatan Operasional</span>
                </div>
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>❌ Copywriting Iklan Sulit</span>
                    <span className="text-indigo-600 font-semibold font-mono">↗ Diotomasi AI</span>
                  </div>
                  <div className="flex justify-between">
                    <span>❌ Pembukuan Manual Lambat</span>
                    <span className="text-indigo-700 font-semibold font-mono">↗ Suara & Teks</span>
                  </div>
                  <div className="flex justify-between">
                    <span>❌ Ekspor Terkendala Bahasa</span>
                    <span className="text-indigo-600 font-semibold font-mono">↗ Multilingual</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="mt-6 text-center">
              <span className="text-[11px] font-medium text-slate-400 inline-flex items-center gap-1.5 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                🚀 Coba 5 simulasi alat bantu di halaman ini
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
