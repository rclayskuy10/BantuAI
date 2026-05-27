'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import AIDemo from '@/components/AIDemo';
import Footer from '@/components/Footer';
import { ShieldAlert, Lightbulb, Sparkles, Target, ArrowRight } from 'lucide-react';

const painPoints = [
  {
    title: 'Kesenjangan Adopsi Digital',
    desc: 'UMKM sering belum memiliki sistem digital yang konsisten untuk pemasaran, respon pelanggan, dan operasional.',
    icon: <ShieldAlert className="h-5 w-5" />,
    iconBg: 'from-rose-500/20 to-amber-500/20 text-rose-600',
  },
  {
    title: 'Kompleksitas Tools Modern',
    desc: 'Platform enterprise mahal dan rumit, memerlukan waktu serta dukungan teknis khusus.',
    icon: <Target className="h-5 w-5" />,
    iconBg: 'from-amber-500/20 to-yellow-500/20 text-amber-600',
  },
  {
    title: 'Kebutuhan Solusi Praktis',
    desc: 'Solusi harus siap pakai, berbahasa lokal, dan memberi dampak cepat pada produktivitas.',
    icon: <Lightbulb className="h-5 w-5" />,
    iconBg: 'from-emerald-500/20 to-teal-500/20 text-emerald-600',
  },
];

const headerVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const timelineVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};

const timelineItemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const impactVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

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
      <section
        id="tentang"
        className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-white via-slate-50 to-white py-20 sm:py-24"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-20 left-[-10%] h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl" />
          <div className="absolute bottom-[-20%] right-[-6%] h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            variants={headerVariants}
            className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-indigo-500 to-sky-400" />
              Memberdayakan Bisnis Lokal dengan AI
            </div>
            <h2 className="mt-5 text-3xl font-extrabold font-heading tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              Teknologi AI yang Dibangun untuk Bisnis Nyata
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
              Kesenjangan akses teknologi membuat UMKM sulit bersaing. BantuAI menghadirkan otomatisasi yang sederhana,
              terukur, dan mudah diadopsi.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={timelineVariants}
              className="relative lg:col-span-6"
            >
              <div className="absolute left-6 top-4 h-[calc(100%-32px)] w-px bg-gradient-to-b from-indigo-200 via-slate-200 to-transparent" />
              <div className="space-y-6 pl-12">
                {painPoints.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={timelineItemVariants}
                    className="group rounded-2xl border border-slate-200/70 bg-white/70 p-5 shadow-[0_16px_40px_-32px_rgba(15,23,42,0.45)] backdrop-blur-xl transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_20px_46px_-28px_rgba(15,23,42,0.5)] sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${
                          item.iconBg
                        } shadow-sm transition-transform duration-300 group-hover:scale-110`}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <h3 className="text-base font-bold font-heading text-slate-900 sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={impactVariants}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8 text-white shadow-2xl sm:p-10">
                <div className="absolute -top-24 right-[-10%] h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />
                <div className="absolute bottom-[-30%] left-[-12%] h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-200">
                    <Sparkles className="h-4 w-4 text-indigo-200" />
                    BantuAI Impact
                  </div>

                  <h3 className="mt-6 text-2xl font-bold font-heading leading-tight text-white sm:text-3xl">
                    Transformasi digital harus dapat diakses oleh setiap pelaku usaha.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                    Kami menyederhanakan AI agar bisnis dapat membuat keputusan cepat, mengurangi beban operasional, dan
                    tumbuh lebih percaya diri.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Platform Terpadu</p>
                      <p className="mt-2 text-2xl font-semibold text-white">Satu ekosistem</p>
                      <p className="mt-1 text-xs text-slate-300">Kebutuhan inti bisnis dalam satu dashboard.</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Modul Inti</p>
                      <p className="mt-2 text-2xl font-semibold text-white">5 solusi</p>
                      <p className="mt-1 text-xs text-slate-300">Marketing, keuangan, latihan balas pesan, ekspor, analitik.</p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      onClick={() => handleScroll('workbench')}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-indigo-400"
                    >
                      <span>Mulai Demo Platform</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleScroll('fitur')}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/90 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
                    >
                      Jelajahi Solusi Kami
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. Comprehensive Responsive Footer */}
      <Footer />
    </main>
  );
}
