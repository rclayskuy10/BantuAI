'use client';

import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScroll('beranda')}>
            <div className="p-2 bg-indigo-50 rounded-xl">
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="text-xl font-bold font-heading tracking-tight text-slate-900">
              Bantu<span className="text-indigo-600">AI</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleScroll('beranda')}
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Beranda
            </button>
            <button
              onClick={() => handleScroll('fitur')}
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Fitur AI
            </button>
            <button
              onClick={() => handleScroll('workbench')}
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Uji Coba AI
            </button>
            <button
              onClick={() => handleScroll('tentang')}
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Misi Sosial
            </button>
            <button
              onClick={() => handleScroll('workbench')}
              className="px-5 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-100 transition-all cursor-pointer"
            >
              Mulai Uji Coba
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 absolute w-full top-16 left-0 px-4 py-4 space-y-3 shadow-inner">
          <button
            onClick={() => handleScroll('beranda')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-lg transition-all"
          >
            Beranda
          </button>
          <button
            onClick={() => handleScroll('fitur')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-lg transition-all"
          >
            Fitur AI
          </button>
          <button
            onClick={() => handleScroll('workbench')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-lg transition-all"
          >
            Uji Coba AI
          </button>
          <button
            onClick={() => handleScroll('tentang')}
            className="block w-full text-left px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-lg transition-all"
          >
            Misi Sosial
          </button>
          <button
            onClick={() => handleScroll('workbench')}
            className="w-full text-center block px-4 py-3 bg-indigo-600 text-white rounded-xl text-base font-semibold hover:bg-indigo-700 transition-all"
          >
            Mulai Uji Coba
          </button>
        </div>
      )}
    </nav>
  );
}
