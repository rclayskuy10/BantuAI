'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import AIDemo from '@/components/AIDemo';
import Footer from '@/components/Footer';
import { ShieldAlert, Lightbulb, Trophy, Target, ArrowRight } from 'lucide-react';

export default function Home() {
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="min-h-screen text-slate-800 antialiased flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* 1. Header Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. High-level Features Presentation */}
      <Features onSelectFeature={setActiveTabIdx} />

      {/* 4. Interactive Live AI Workbench Sandbox */}
      <AIDemo activeTabIdx={activeTabIdx} setActiveTabIdx={setActiveTabIdx} />

      {/* 5. Tournament Context / Social Mission Section */}
      <section id="tentang" className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider font-heading">
              Latar Belakang & Aspirasi
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-950 font-heading mt-4">
              Mengapa BantuAI Begitu Krusial?
            </h2>
            <p className="text-slate-500 mt-4 leading-relaxed text-sm md:text-base">
              Menyeimbangkan peta persaingan usaha mikro dengan korporasi raksasa melalui jembatan kecerdasan buatan terjangkau.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Column 1: Pain Points */}
            <div className="lg:col-span-5 space-y-8 text-left">
              <div className="flex gap-4 items-start">
                <div className="p-3 bg-rose-50 text-rose-600 rounded-xl shrink-0 border border-rose-100/50">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading">Realita Lapangan Penuh Tantangan</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Meskipun UMKM menyerap mayoritas tenaga kerja nasional, <strong>44% pelaku usaha masih bingung menjalankan iklan digital</strong>, dan <strong>60% mengeluhkan persaingan harga tak adil</strong> di raksasa e-commerce.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl shrink-0 border border-amber-100/50">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading">Solusi yang Ada Terlalu Rumit</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Seringkali, sistem CRM, akunting, dan asisten copywriting yang beredar di pasar didesain dengan biaya pendaftaran mahal serta visual dashboard berbelit-belit yang mengintimidasi pelaku usaha mikro.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0 border border-emerald-100/50">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-heading">Demokratisasi Lewat Bahasa Alami</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Dengan <strong>Generative AI</strong>, teknologi dituntut mengerti ritme bahasa manusia, bukan sebaliknya. Cukup instruksikan apa yang dimau (tanya analitik, catat kas, buat copywriting) dan nikmati hasilnya dalam hitungan detik.
                  </p>
                </div>
              </div>
            </div>

            {/* Column 2: Big Quote / Banner */}
            <div className="lg:col-span-7 bg-slate-950 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden text-left shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl -z-10"></div>
              
              <div className="flex items-center gap-3 mb-8">
                <Trophy className="w-6 h-6 text-amber-400" />
                <span className="text-xs font-bold tracking-widest text-slate-450 uppercase font-mono">BantuAI Social Impact Mission</span>
              </div>

              <p className="text-xl md:text-2xl font-bold font-heading leading-snug text-slate-100">
                "Hanya 12% UMKM Indonesia yang berhasil bermigrasi ke ekosistem teknologi digital secara utuh."
              </p>
              
              <p className="text-xs mt-6 text-slate-400 leading-relaxed max-w-xl">
                BantuAI didesain sebagai aplikasi ramah inklusi yang merangkul 88% sisa pelaku UMKM yang belum tersentuh modernisasi. Membantu hilirisasi produk kerajinan, kuliner tradisional, dan fesyen lokal menembus kedaulatan ekonomi dunia.
              </p>

              {/* Action box inside black container */}
              <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-semibold text-white">Ingin menguji kegunaannya?</span>
                  <span className="text-[11px] text-slate-500">Coba secara gratis pada dashboard asisten interaktif kami</span>
                </div>
                <button
                  onClick={() => handleScroll('workbench')}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Mulai Simulasi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 6. Comprehensive Responsive Footer */}
      <Footer />
    </main>
  );
}
