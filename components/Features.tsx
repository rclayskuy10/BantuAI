'use client';

import { motion } from 'framer-motion';
import { MessageSquare, BarChart3, Globe, Sparkles, Wallet, ArrowUpRight } from 'lucide-react';

const features = [
  {
    title: 'Studio Konten AI',
    desc: 'Rancang strategi konten, caption, dan visual dari brief singkat. Siap untuk kanal utama bisnis.',
    badge: 'Marketing AI',
    cta: 'Lihat Contoh',
    accent: 'from-indigo-500/20 via-transparent to-violet-500/20',
    iconBg: 'from-indigo-500/20 to-violet-500/20 text-indigo-700',
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: 'Keuangan Cerdas',
    desc: 'Ubah transaksi harian menjadi ringkasan keuangan instan tanpa spreadsheet.',
    badge: 'Finance Ops',
    cta: 'Lihat Ringkasan',
    accent: 'from-emerald-500/20 via-transparent to-teal-500/20',
    iconBg: 'from-emerald-500/20 to-teal-500/20 text-emerald-700',
    icon: <Wallet className="h-5 w-5" />,
  },
  {
    title: 'Latihan Balas Pesan Pelanggan',
    desc: 'Latihan cara membalas pesan pelanggan berbasis data usaha.',
    badge: 'Reply Training',
    cta: 'Mulai Latihan',
    accent: 'from-sky-500/20 via-transparent to-blue-500/20',
    iconBg: 'from-sky-500/20 to-blue-500/20 text-sky-700',
    icon: <MessageSquare className="h-5 w-5" />,
  },
  {
    title: 'Ekspor Cerdas',
    desc: 'Optimalkan listing multibahasa dan positioning untuk pasar ekspor yang lebih percaya diri.',
    badge: 'Global Growth',
    cta: 'Eksplorasi Ekspor',
    accent: 'from-fuchsia-500/20 via-transparent to-purple-500/20',
    iconBg: 'from-fuchsia-500/20 to-purple-500/20 text-fuchsia-700',
    icon: <Globe className="h-5 w-5" />,
  },
  {
    title: 'Analitik Prediktif',
    desc: 'Forecast permintaan, rekomendasi stok, dan taktik berbasis data.',
    badge: 'Predictive BI',
    cta: 'Cek Prediksi',
    accent: 'from-amber-500/20 via-transparent to-orange-500/20',
    iconBg: 'from-amber-500/20 to-orange-500/20 text-amber-700',
    icon: <BarChart3 className="h-5 w-5" />,
  },
];

const headerVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const gridVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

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

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>, idx: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleSelect(idx);
    }
  };

  return (
    <section
      id="fitur"
      className="relative overflow-hidden border-y border-slate-100 bg-gradient-to-b from-slate-50 via-white to-slate-50 py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-10%] h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="absolute bottom-[-18%] left-[-8%] h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header section */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
          variants={headerVariants}
          className="mx-auto mb-12 max-w-4xl text-center sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600 shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-sky-400" />
            Ekosistem AI untuk Operasional Bisnis
          </div>
          <h2 className="mt-5 text-3xl font-extrabold font-heading tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Solusi AI Terintegrasi untuk Pertumbuhan UMKM
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            Optimalkan pemasaran, keuangan, latihan balas pesan pelanggan, ekspor, dan analitik dalam satu platform yang ringkas, terukur, dan mudah diadopsi.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={gridVariants}
          className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-8"
        >
          {features.map((item, idx) => {
            const colAdjust = idx === 3 ? 'lg:col-start-2' : idx === 4 ? 'lg:col-start-4' : '';
            return (
            <motion.article
              key={item.title}
              variants={cardVariants}
              onClick={() => handleSelect(idx)}
              onKeyDown={(event) => handleKeyDown(event, idx)}
              role="button"
              tabIndex={0}
              className={`group relative flex h-full cursor-pointer lg:col-span-2 ${colAdjust}`}
            >
              <div className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-6 shadow-[0_18px_50px_-32px_rgba(15,23,42,0.45)] backdrop-blur-xl transition-all duration-300 ease-in-out group-hover:-translate-y-1 group-hover:shadow-[0_24px_60px_-30px_rgba(15,23,42,0.55)] sm:p-7">
                <span
                  className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br ${item.accent} opacity-0 transition-all duration-300 ease-in-out group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${
                      item.iconBg
                    } shadow-sm transition-transform duration-300 group-hover:scale-110`}
                  >
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {item.badge}
                  </span>
                </div>

                <div className="relative mt-6 flex-1">
                  <h3 className="text-lg font-bold font-heading text-slate-950 transition-colors duration-300 group-hover:text-indigo-600 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {item.desc}
                  </p>
                </div>

                <div className="relative mt-6 mt-auto">
                  <div className="flex w-full items-center justify-between rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 ease-in-out group-hover:border-indigo-200 group-hover:bg-white group-hover:text-indigo-600">
                    <span>{item.cta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
