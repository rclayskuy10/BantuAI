'use client';

export default function Footer() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gradient-to-r from-white via-slate-700 to-slate-950 text-slate-100 py-16 border-t border-slate-300/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Logo / Tagline Column */}
          <div className="col-span-1 md:col-span-2 text-left text-slate-900">
            <div className="flex items-center mb-4">
              <img src="/bantuai.png" alt="BantuAI" className="h-20 w-auto sm:h-20" loading="lazy" />
            </div>
            <p className="text-sm text-slate-700 leading-relaxed max-w-sm">
              Platform AI modern untuk membantu bisnis berkembang lebih cepat, efisien, dan kompetitif di era digital. Mudah digunakan tanpa kompleksitas teknis.
            </p>
          </div>

          {/* Quick Nav Column */}
          <div className="text-left col-span-1 text-slate-100">
            <h4 className="text-sm font-semibold text-white tracking-widest uppercase mb-4 font-heading">
              Platform AI
            </h4>
            <div className="space-y-2 text-sm flex flex-col items-start">
              <button onClick={() => handleScroll('fitur')} className="hover:text-white transition-colors cursor-pointer">Produk AI</button>
              <button onClick={() => handleScroll('workbench')} className="hover:text-white transition-colors cursor-pointer font-medium text-slate-200">Demo Platform</button>
              <button onClick={() => handleScroll('tentang')} className="hover:text-white transition-colors cursor-pointer">Tentang Kami</button>
            </div>
          </div>

          {/* Social Impact Footnote */}
          <div className="text-left col-span-1 text-slate-100">
            <h4 className="text-sm font-semibold text-white tracking-widest uppercase mb-4 font-heading">
              Inklusi Digital
            </h4>
            <p className="text-xs text-slate-200 leading-relaxed">
              Kami membangun teknologi AI yang ringan, mudah digunakan, dan dapat diakses oleh pelaku usaha dari berbagai skala bisnis di Indonesia.
            </p>
          </div>

        </div>

        {/* Divider line */}
        <div className="border-t border-slate-300/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-700">© {new Date().getFullYear()} BantuAI. Hak cipta dilindungi.</p>
          <div className="flex gap-6">
            <span className="text-slate-200/80">Efisiensi Operasional</span>
            <span className="text-slate-200/80">Produktivitas UMKM</span>
            <span className="text-slate-200/80">AI Praktis</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
