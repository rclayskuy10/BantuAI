'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'fitur', label: 'Platform AI' },
  { id: 'workbench', label: 'Demo Platform' },
];

const ctaItem = { id: 'tentang', label: 'Mengapa BantuAI' };

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      return;
    }

    const originalOverflow = document.body.style.overflow;
    const originalTouchAction = document.body.style.touchAction;

    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.touchAction = originalTouchAction;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center cursor-pointer" onClick={() => handleScroll('beranda')}>
              <img src="/bantuai.png" alt="BantuAI" className="h-20 w-auto sm:h-20" />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleScroll(item.id)}
                  className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleScroll(ctaItem.id)}
                className="px-5 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-100 transition-all cursor-pointer"
              >
                {ctaItem.label}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen((prev) => !prev)}
                className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                aria-controls="mobile-drawer"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-[60] backdrop-blur-md bg-black/30 transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <aside
        id="mobile-drawer"
        className={`md:hidden fixed top-0 right-0 z-[70] h-[100dvh] w-[78%] max-w-sm transform transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        } rounded-l-3xl shadow-xl shadow-slate-900/20 border border-white/40 bg-white/70 backdrop-blur-xl`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className="flex h-full flex-col px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">Navigasi</div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full border border-white/40 bg-white/60 p-2 text-slate-700 shadow-sm transition-all duration-300 ease-in-out hover:bg-white hover:text-slate-900"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8 flex flex-1 flex-col gap-3">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className={`group flex w-full items-center justify-between rounded-2xl border border-white/40 bg-white/60 px-4 py-3 text-base font-semibold text-slate-800 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-md ${
                  isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}
                style={{ transitionDelay: `${120 + index * 70}ms` }}
              >
                <span>{item.label}</span>
                <span className="text-xs text-slate-400 transition-all duration-300 ease-in-out group-hover:text-indigo-500">
                  Lihat
                </span>
              </button>
            ))}

            <button
              onClick={() => handleScroll(ctaItem.id)}
              className={`mt-4 w-full rounded-2xl bg-indigo-600 px-4 py-3 text-base font-semibold text-white shadow-xl shadow-indigo-500/30 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-indigo-700 ${
                isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
              }`}
              style={{ transitionDelay: `${120 + navItems.length * 70}ms` }}
            >
              {ctaItem.label}
            </button>
          </div>

          <div className="mt-6 text-xs text-slate-400">
            Akses cepat ke platform dan demo.
          </div>
        </div>
      </aside>
    </>
  );
}
