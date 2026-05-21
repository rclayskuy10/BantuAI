'use client';

import { MessageSquare, BarChart3, Globe, PenTool, Wallet, ArrowUpRight } from 'lucide-react';

const features = [
  {
    title: "AI Konten Marketing",
    desc: "Buat copywriting media sosial premium, ide visual kreatif dan hashtag populer instan dari info produk.",
    themeColor: "from-indigo-50 to-violet-50 text-indigo-700 hover:border-indigo-300",
    iconBg: "bg-indigo-100/75 text-indigo-700",
    icon: <PenTool className="w-5 h-5" />,
    badge: "Pemasaran"
  },
  {
    title: "Asisten Keuangan Cerdas",
    desc: "Catat pemasukan & pengeluaran dari teks catatan harian biasa. AI merangkum laporan laba rugi instan.",
    themeColor: "from-emerald-50 to-teal-50 text-emerald-700 hover:border-emerald-300",
    iconBg: "bg-emerald-100/75 text-emerald-700",
    icon: <Wallet className="w-5 h-5" />,
    badge: "Keuangan"
  },
  {
    title: "Customer Bot Otomatis",
    desc: "Simulasikan asisten WhatsApp interaktif yang siap membalas pelanggan 24/7 berdasarkan informasi tokomu.",
    themeColor: "from-blue-50 to-sky-50 text-blue-700 hover:border-blue-300",
    iconBg: "bg-blue-100/75 text-blue-700",
    icon: <MessageSquare className="w-5 h-5" />,
    badge: "Layanan"
  },
  {
    title: "Alat Bantu Ekspor",
    desc: "Optimasi nama, storytelling produk, deskripsi multi-bahasa, serta insights kebudayaan negara tujuan.",
    themeColor: "from-purple-50 to-fuchsia-50 text-purple-700 hover:border-purple-300",
    iconBg: "bg-purple-100/75 text-purple-700",
    icon: <Globe className="w-5 h-5" />,
    badge: "Ekspor"
  },
  {
    title: "Analitik Prediktif Bisnis",
    desc: "Prediksi penjualan 2 minggu ke depan, peringatan stok belanja kritis, dan strategi mendongkrak hari sepi.",
    themeColor: "from-amber-50 to-orange-50 text-amber-700 hover:border-amber-300",
    iconBg: "bg-amber-100/75 text-amber-700",
    icon: <BarChart3 className="w-5 h-5" />,
    badge: "Analitik"
  }
];

interface FeaturesProps {
  onSelectFeature?: (index: number) => void;
}

export default function Features({ onSelectFeature }: FeaturesProps) {
  const handleSelect = (idx: number) => {
    if (onSelectFeature) {
      onSelectFeature(idx);
    }
    const element = document.getElementById('workbench');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="fitur" className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">
            Fitur Utama BantuAI
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading tracking-tight text-slate-900 mt-4">
            Teknologi Canggih yang Dirancang Sederhana
          </h2>
          <p className="text-slate-500 mt-4 text-base md:text-lg leading-relaxed">
            Menghilangkan jurang keahlian teknis. Pilih salah satu alat di bawah untuk mulai menggunakannya secara langsung di web kami.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`p-8 bg-slate-50/50 rounded-2xl border border-slate-100/90 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer flex flex-col justify-between`}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-xl transition-transform duration-300 group-hover:scale-110 ${item.iconBg}`}>
                    {item.icon}
                  </div>
                  <span className="text-[10px] bg-slate-100 font-bold text-slate-600 px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
                    {item.badge}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold font-heading text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 group-hover:gap-2.5 transition-all mt-auto pt-2">
                <span>Coba Sekarang</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
