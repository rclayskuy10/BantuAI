'use client';

import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="beranda" className="pt-32 pb-16 px-4 md:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">
        
        {/* Left column: Text content */}
        <div className="flex-1 text-left max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight text-slate-950 leading-[1.1]">
            Platform AI Modern untuk <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700">UMKM Indonesia</span>
          </h1>

          <div className="mt-6 text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl space-y-4">
            <p>
              Sederhanakan pemasaran, keuangan, dan latihan balas pesan pelanggan dalam satu platform AI yang mudah digunakan.
            </p>
            <p>
              BantuAI membantu bisnis kecil bekerja lebih cepat, lebih rapi, dan siap tumbuh di era digital tanpa kompleksitas teknis.
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <button
              onClick={() => handleScroll('workbench')}
              className="w-full sm:w-auto px-6 py-3.5 bg-indigo-600 text-white rounded-xl font-semibold text-base hover:bg-indigo-700 shadow-md hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Mulai Demo Gratis
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll('fitur')}
              className="w-full sm:w-auto px-6 py-3.5 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold text-base hover:bg-slate-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Lihat Platform
            </button>
          </div>

        </div>

        {/* Right column: Why BantuAI */}
        <div className="flex-1 w-full max-w-md lg:max-w-xl relative lg:self-start">
          <div className="absolute inset-0 bg-indigo-200/30 rounded-3xl blur-3xl -z-10 translate-x-4 translate-y-4" />
          <div className="relative overflow-hidden rounded-3xl border border-indigo-100/80 bg-gradient-to-br from-white via-indigo-50/60 to-violet-50/60 p-6 md:p-7 shadow-[0_20px_50px_-30px_rgba(15,23,42,0.35)]">
            <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-indigo-200/40 blur-2xl" />
            <div className="relative">
              <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-700">Mengapa BantuAI</h3>
              <div className="mt-2 h-1 w-12 rounded-full bg-indigo-200" />
            </div>
            <div className="relative mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <span className="block text-2xl font-extrabold text-slate-900 font-heading">64 Juta+</span>
                <span className="block text-sm font-semibold text-slate-800 leading-snug">UMKM di Indonesia</span>
                <span className="block text-[11px] text-slate-500 font-medium mt-2 leading-relaxed">
                  UMKM menjadi tulang punggung ekonomi nasional
                </span>
              </div>
              <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <span className="block text-2xl font-extrabold text-indigo-700 font-heading">Adopsi Digital</span>
                <span className="block text-sm font-semibold text-slate-800 leading-snug">Masih Terbatas</span>
                <span className="block text-[11px] text-slate-500 font-medium mt-2 leading-relaxed">
                  Banyak bisnis belum memiliki sistem digital yang konsisten
                </span>
              </div>
              <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-md">
                <span className="block text-2xl font-extrabold text-violet-700 font-heading">Mudah Digunakan</span>
                <span className="block text-[11px] text-slate-500 font-medium mt-2 leading-relaxed">
                  Antarmuka berbahasa Indonesia, siap dipakai tim kecil
                </span>
              </div>
            </div>
          </div>
        </div>

        </div>
      </div>
    </section>
  );
}
