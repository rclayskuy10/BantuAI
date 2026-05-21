'use client';

import { useState, useRef, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import { 
  PenTool, Wallet, MessageSquare, Globe, BarChart3, 
  Send, Loader2, Copy, Check, RefreshCw, 
  Play, TrendingUp, AlertTriangle, ArrowRight, ShieldCheck, HelpCircle, Download
} from 'lucide-react';

interface Tab {
  id: string;
  name: string;
  description: string;
  icon: any;
  color: string;
  bgColor: string;
  borderColor: string;
}

const tabs: Tab[] = [
  {
    id: "marketing",
    name: "Konten Pemasaran",
    description: "Buat caption medsos premium, ide visual & hashtags.",
    icon: PenTool,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50/60",
    borderColor: "border-indigo-100"
  },
  {
    id: "finance",
    name: "Catat Keuangan",
    description: "Teks transaksi diubah jadi laporan finansial otomatis.",
    icon: Wallet,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50/60",
    borderColor: "border-emerald-100"
  },
  {
    id: "chatbot",
    name: "Asisten Chatbot",
    description: "Simulasikan asisten WhatsApp interaktif 24/7.",
    icon: MessageSquare,
    color: "text-blue-600",
    bgColor: "bg-blue-50/60",
    borderColor: "border-blue-100"
  },
  {
    id: "export",
    name: "Mitra Ekspor",
    description: "Optimalkan cerita lokal & deskripsi multibahasa.",
    icon: Globe,
    color: "text-purple-600",
    bgColor: "bg-purple-50/60",
    borderColor: "border-purple-100"
  },
  {
    id: "analytics",
    name: "Analitis Prediktif",
    description: "Ketahui tren penjualan & waktu stock kritis tokomu.",
    icon: BarChart3,
    color: "text-amber-600",
    bgColor: "bg-amber-50/60",
    borderColor: "border-amber-100"
  },
];

interface AIDemoProps {
  activeTabIdx: number;
  setActiveTabIdx: (idx: number) => void;
}

export default function AIDemo({ activeTabIdx, setActiveTabIdx }: AIDemoProps) {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Core API results state
  const [marketingResult, setMarketingResult] = useState<string>("");
  const [financeResult, setFinanceResult] = useState<any>(null);
  const [exportResult, setExportResult] = useState<string>("");
  const [analyticsResult, setAnalyticsResult] = useState<string>("");

  // Chatbot state
  const [storeInfo, setStoreInfo] = useState<string>(
    "Nama Toko: Kerupuk Kemplang Cik Nur\nProduk: Kemplang Panggang Asli Palembang (Rp 25.000 per bungkus), Sambal Nanas Terasi Pedas (Rp 10.000).\nCara Order: Kirim Nama, Alamat, dan Jumlah pesanan ke admin. Pengiriman gratis minimal beli 4 bungkus se-Palembang.\nOperasional: Setiap hari jam 08:00 - 18:00 WIB."
  );
  const [chatBotMessages, setChatBotMessages] = useState<any[]>([
    { sender: "assistant", text: "Halo Kak! Saya asisten virtual toko Cik Nur yang siaga 24/7. Ada yang bisa saya bantu tentang produk Kemplang panggang kami? 😊" }
  ]);
  const [newChatMsg, setNewChatMsg] = useState("");
  const [botTyping, setBotTyping] = useState(false);

  // Marketing form state
  const [mName, setMName] = useState("Sambal Cumi Judes Mamah Euis");
  const [mCategory, setMCategory] = useState("Kuliner Makanan Pedas");
  const [mDesc, setMDesc] = useState("Sambal ulek rumahan dengan potongan cumi asin segar yang melimpah, pedas cabai rawit merah segar murni, tanpa bahan pengawet, dikemas dalam botol kedap udara 200 gram.");
  const [mChannel, setMChannel] = useState("Instagram Feed");
  const [mTone, setMTone] = useState("Santai, Akrab, & Menggiurkan");

  // Finance form state
  const [fText, setFText] = useState("hari ini dapet omset penjualan jualan sambal Rp 450.000, trus tadi siang beli cabai rawit basah 2kg seharga Rp 120.000, bayar gas tabung Rp 25.000, sama dapet tips dari langganan baik hati Rp 10.000");

  // Export form state
  const [eDesc, setEDesc] = useState("Gula Aren Semut Organik (Organic Coconut Palm Sugar) murni hasil sadapan petani lokal di Banyumas. Kering, kadar air di bawah 2%, butiran halus mudah larut, tanpa bahan kimia pengawet, sertifikasi organik Indonesia.");
  const [eTarget, setETarget] = useState("Jepang");

  // Analytics form state
  const [aCategory, setACategory] = useState("Warung Kopi & Roti Bakar");
  const [aBaseline, setABaseline] = useState(
    "Senin: Rp 150.000 (Rame pagi karena sarapan)\nSelasa: Rp 120.000 (Hari sepi)\nRabu: Rp 140.000\nKamis: Rp 210.000 (Promo Ojol Rp 20.000 potongan)\nJumat: Rp 280.000 (Banyak nongkrong sore)\nSabtu: Rp 490.000 (Malam minggu puncak rame)\nMinggu: Rp 350.000 (Rame setelah aktivitas olahraga pagi)"
  );

  const activeTab = tabs[activeTabIdx];

  // Auto-fill template functions
  const fillSampleMarketing = (sampleNum: number) => {
    if (sampleNum === 1) {
      setMName("Mukena Silk Premium Malika");
      setMCategory("Busana Muslimah Premium");
      setMDesc("Mukena berbahan sutra satin berkualitas tinggi, adem di kulit, jahitan tepi eksklusif, dihiasi renda rajut mewah dan tas genggam elegan. Cocok untuk mahar pernikahan maupun ibadah harian.");
      setMChannel("Instagram Feed / Ads");
      setMTone("Anggun, Menyentuh Hati, & Eksklusif");
    } else if (sampleNum === 2) {
      setMName("Kopi Susu Gula Aren Botolan 'Senja'");
      setMCategory("Minuman Kekinian");
      setMDesc("Kopi espreso susu segar dipadu gula aren cair organik premium murni. Manis pas, tidak bikin kembung, dikemas botol kaca 250ml ramah lingkungan.");
      setMChannel("TikTok Reels");
      setMTone("Lucu, Relatable, Trendi Anak Muda");
    }
  };

  const fillSampleFinance = (sampleNum: number) => {
    if (sampleNum === 1) {
      setFText("beli tepung terigu segitiga biru 5 kg abis Rp 65.000, beli margarin kiloan Rp 42.000, lalu laku martabak keju susu sebanyak 15 porsi dapet omset Rp 375.000, sama bayar upah harian asisten pembantu Rp 50.000");
    } else if (sampleNum === 2) {
      setFText("omset penjualan jilbab motif hari ini Rp 1.200.000, bayar sewa space harian Rp 100.000, beli packing ziplock estetik Rp 45.000, trus ada biaya kembalian kurir ojol yang rugi Rp 12.000");
    }
  };

  const fillSampleExport = (sampleNum: number) => {
    if (sampleNum === 1) {
      setEDesc("Keripik Tempe Sagu renyah tipis bebas gluten dengan rasa original gurih ketumbar. Diproduksi rumahan higienis menggunakan kedelai non-GMO berkualitas super.");
      setETarget("Amerika Serikat");
    } else if (sampleNum === 2) {
      setEDesc("Sabun Herbal Batang Kelapa Organik hasil saponifikasi kelapa murni (VCO) dicampur lulur kunyit alami dan madu hutan sumatera untuk mencerahkan kulit sensitif.");
      setETarget("Korea Selatan");
    }
  };

  const fillSampleAnalytics = (sampleNum: number) => {
    if (sampleNum === 1) {
      setACategory("Toko Kelontong Berkah");
      setABaseline("Senin: Penjualan Rp 600.000 (pembelian beras mingguan)\nSelasa: Penjualan Rp 450.000\nRabu: Penjualan Rp 480.000\nKamis: Penjualan Rp 400.000 (hari distributor datang)\nJumat: Penjualan Rp 650.000\nSabtu: Penjualan Rp 920.000 (Peak belanja mingguan perumahan)\nMinggu: Penjualan Rp 700.000");
    } else if (sampleNum === 2) {
      setACategory("Jasa Cuci Motor & Helm 'Clink'");
      setABaseline("Senin: Cuci 12 motor (Rp 180.000)\nSelasa: Cuci 8 motor (Rp 120.000)\nRabu: Cuci 10 motor (Rp 150.000)\nKamis: Cuci 7 motor (Rp 105.000)\nJumat: Cuci 15 motor (Rp 225.000)\nSabtu: Cuci 35 motor (Rp 525.000 - antrean panjang)\nMinggu: Cuci 40 motor (Rp 600.000 - peak akhir pekan)");
    }
  };

  const fillSampleChatbot = (sampleNum: number) => {
    if (sampleNum === 1) {
      setStoreInfo("Nama Toko: Buket Bunga Estetik 'FloraFloria'\nProduk: Buket bunga mawar segar mulai Rp 80.000, Hand Bouquet wisuda kering premium Rp 125.000, Custom papan akrilik Rp 50.000.\nKetentuan: Order minim H-2 wisuda. Pengiriman instan ojol dari Kebayoran Baru.\nOperasional: Senin-Sabtu 09:00 - 17:00 WIB.");
      setChatBotMessages([
        { sender: "assistant", text: "Halo Kak! FloraFloria di sini. Ada kebutuhan buket mawar segar atau kado wisuda besok? 🌸✨" }
      ]);
    } else if (sampleNum === 2) {
      setStoreInfo("Nama Toko: Seblak Judes Prasmanan Pawon Mba Dian\nProduk: Prasmanan seblak 30+ topping mulai dari Rp 1.000 (kerupuk, bakso, ceker, cilok, jamur, crabstick, tulang rangu, dumpling keju).\nAlamat: Jalan Merpati No. 5, Sleman, Yogyakarta.\nOperasional: Selasa-Minggu jam 11:00 - 20:00 WIB (Senin Tutup).");
      setChatBotMessages([
        { sender: "assistant", text: "Halo cah ayu & cah bagus! Monggo, mau tanya seblak prasmanan level pedas Pawon Mba Dian? 🔥" }
      ]);
    }
  };

  // Helper function to call the backend API route
  const handleAIAction = async () => {
    setLoading(true);
    setError(null);
    let payload = {};

    if (activeTab.id === "marketing") {
      payload = { productName: mName, category: mCategory, description: mDesc, channel: mChannel, tone: mTone };
    } else if (activeTab.id === "finance") {
      payload = { text: fText };
    } else if (activeTab.id === "export") {
      payload = { indonesianDesc: eDesc, targetCountry: eTarget };
    } else if (activeTab.id === "analytics") {
      payload = { category: aCategory, baselineData: aBaseline };
    } else {
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: activeTab.id, payload })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Terjadi galat respons server.");
      }

      // Store responses
      if (activeTab.id === "marketing") {
        setMarketingResult(data.result);
      } else if (activeTab.id === "finance") {
        setFinanceResult(data.result);
      } else if (activeTab.id === "export") {
        setExportResult(data.result);
      } else if (activeTab.id === "analytics") {
        setAnalyticsResult(data.result);
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Gagal menghubungi asisten AI.");
    } finally {
      setLoading(false);
    }
  };

  // Handle chatbot simulation send
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatMsg.trim()) return;

    const userMessage = { sender: "user", text: newChatMsg };
    const updatedMessages = [...chatBotMessages, userMessage];
    
    setChatBotMessages(updatedMessages);
    setNewChatMsg("");
    setBotTyping(true);
    setError(null);

    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          action: "chatbot", 
          payload: { storeInfo, messages: updatedMessages } 
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Simulasi gagal merespon.");
      }

      setChatBotMessages([
        ...updatedMessages,
        { sender: "assistant", text: data.result }
      ]);
    } catch (err: any) {
      console.error(err);
      setChatBotMessages([
        ...updatedMessages,
        { sender: "assistant", text: "Maaf Kak, simulasi lagi sibuk nih. Silakan coba kirim ulang ya!" }
      ]);
    } finally {
      setBotTyping(false);
    }
  };

  const copyToClipboard = (textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildPdfFileName = (slug: string) => {
    const stamp = new Date().toISOString().slice(0, 10);
    return `bantuai-${slug}-${stamp}.pdf`;
  };

  const downloadPdf = (title: string, body: string, filename: string) => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const margin = 48;
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const contentWidth = pageWidth - margin * 2;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(title, margin, margin);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);

    const lines = doc.splitTextToSize(body, contentWidth);
    let cursorY = margin + 24;

    lines.forEach((line: string) => {
      if (cursorY > pageHeight - margin) {
        doc.addPage();
        cursorY = margin;
      }
      doc.text(line, margin, cursorY);
      cursorY += 16;
    });

    doc.save(filename);
  };

  const formatCurrency = (value?: number) => {
    if (typeof value !== 'number') return '-';
    return `Rp ${value.toLocaleString('id-ID')}`;
  };

  const formatFinanceReport = (data: any) => {
    if (!data) return '';
    const summary = data.summary || {};
    const lines = [
      'Ringkasan',
      `Total Pemasukan: ${formatCurrency(summary.totalIncome)}`,
      `Total Pengeluaran: ${formatCurrency(summary.totalOutcome)}`,
      `Laba Bersih: ${formatCurrency(summary.netProfit)}`,
      '',
      'Analisis Singkat',
      summary.overview || '-',
      '',
      'Transaksi'
    ];

    const transactions = Array.isArray(data.transactions) ? data.transactions : [];
    if (transactions.length === 0) {
      lines.push('Tidak ada transaksi terklasifikasi.');
    } else {
      transactions.forEach((item: any, idx: number) => {
        const amount = typeof item.amount === 'number' ? `Rp ${item.amount.toLocaleString('id-ID')}` : '-';
        lines.push(`${idx + 1}. ${item.date || '-'} | ${item.description || '-'} | ${item.type || '-'} | ${item.category || '-'} | ${amount}`);
      });
    }

    return lines.join('\n');
  };

  const formatChatTranscript = (messages: any[]) => {
    return messages.map((msg) => {
      const role = msg.sender === 'assistant' ? 'Asisten' : 'Pelanggan';
      return `${role}: ${msg.text}`;
    }).join('\n');
  };

  const downloadMarketingPdf = () => {
    if (!marketingResult) return;
    const body = [
      `Tanggal: ${new Date().toLocaleDateString('id-ID')}`,
      '',
      'Input Produk',
      `Nama Produk: ${mName}`,
      `Kategori: ${mCategory}`,
      `Media: ${mChannel}`,
      `Gaya Bahasa: ${mTone}`,
      `Deskripsi: ${mDesc}`,
      '',
      'Hasil AI',
      marketingResult
    ].join('\n');

    downloadPdf('BantuAI - Konten Pemasaran', body, buildPdfFileName('marketing'));
  };

  const downloadFinancePdf = () => {
    if (!financeResult) return;
    const body = [
      `Tanggal: ${new Date().toLocaleDateString('id-ID')}`,
      '',
      'Catatan Asli',
      fText,
      '',
      formatFinanceReport(financeResult)
    ].join('\n');

    downloadPdf('BantuAI - Laporan Keuangan', body, buildPdfFileName('finance'));
  };

  const downloadChatbotPdf = () => {
    if (!chatBotMessages || chatBotMessages.length === 0) return;
    const body = [
      `Tanggal: ${new Date().toLocaleDateString('id-ID')}`,
      '',
      'Profil Toko',
      storeInfo,
      '',
      'Percakapan',
      formatChatTranscript(chatBotMessages)
    ].join('\n');

    downloadPdf('BantuAI - Simulasi Chatbot', body, buildPdfFileName('chatbot'));
  };

  const downloadExportPdf = () => {
    if (!exportResult) return;
    const body = [
      `Tanggal: ${new Date().toLocaleDateString('id-ID')}`,
      '',
      'Input Ekspor',
      `Negara Tujuan: ${eTarget}`,
      `Deskripsi Produk: ${eDesc}`,
      '',
      'Hasil AI',
      exportResult
    ].join('\n');

    downloadPdf('BantuAI - Strategi Ekspor', body, buildPdfFileName('export'));
  };

  const downloadAnalyticsPdf = () => {
    if (!analyticsResult) return;
    const body = [
      `Tanggal: ${new Date().toLocaleDateString('id-ID')}`,
      '',
      'Input Analitik',
      `Kategori Usaha: ${aCategory}`,
      'Data Penjualan Mingguan:',
      aBaseline,
      '',
      'Hasil AI',
      analyticsResult
    ].join('\n');

    downloadPdf('BantuAI - Analitik Prediktif', body, buildPdfFileName('analytics'));
  };

  // Safe inline text formatting parser for clean rendering without dangerouslySetInnerHTML
  function renderFormattedText(text: string) {
    if (!text) return null;
    return text.split('\n').map((line, index) => {
      // Heading level 4
      if (line.startsWith('####')) {
        return <h5 key={index} className="text-sm font-bold text-slate-800 mt-4 mb-1 uppercase tracking-wider font-heading">{line.replace('####', '').trim()}</h5>;
      }
      // Heading level 3
      if (line.startsWith('###')) {
        return <h4 key={index} className="text-base font-bold text-slate-900 mt-5 mb-2 font-heading flex items-center border-l-2 border-indigo-500 pl-2">{line.replace('###', '').trim()}</h4>;
      }
      // Heading level 2
      if (line.startsWith('##')) {
        return <h3 key={index} className="text-lg font-bold text-slate-950 mt-6 mb-3 font-heading border-b border-slate-100 pb-1.5">{line.replace('##', '').trim()}</h3>;
      }
      // Heading level 1
      if (line.startsWith('#')) {
        return <h2 key={index} className="text-xl font-bold text-slate-950 mt-8 mb-4 font-heading">{line.replace('#', '').trim()}</h2>;
      }
      
      // List item bullet check
      if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
        const cleanLine = line.replace(/^[-*]\s*/, '');
        return (
          <ul key={index} className="list-disc pl-5 my-1.5 space-y-1">
            <li className="text-sm text-slate-600 leading-relaxed">{renderInlineFormatting(cleanLine)}</li>
          </ul>
        );
      }

      // Normal text fallback
      if (line.trim() === '') {
        return <div key={index} className="h-2" />;
      }
      return <p key={index} className="text-sm text-slate-600 leading-relaxed my-1.5">{renderInlineFormatting(line)}</p>;
    });
  }

  function renderInlineFormatting(inputText: string) {
    // Basic regex placeholder split for bold **text**
    const parts = inputText.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  }

  return (
    <section id="workbench" className="py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-700 bg-amber-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-100/50">
            Pusat Kerja BantuAI
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 font-heading mt-4">
            Uji Coba Dashboard Generative AI
          </h2>
          <p className="text-slate-500 mt-3 text-sm md:text-base">
            Uji coba langsung ke-5 alat asisten AI dengan kunci sandi API Anda. Masukkan data real tokomu atau gunakan contoh prasetel siap pakai.
          </p>
        </div>

        {/* Outer App Frame */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden min-h-[600px] flex flex-col">
          
          {/* Top Panel - Tab Selector */}
          <div className="bg-slate-50/50 border-b border-slate-100 grid grid-cols-2 md:grid-cols-5 p-2 gap-1.5">
            {tabs.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = activeTabIdx === idx;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTabIdx(idx);
                    setError(null);
                  }}
                  className={`col-span-1 flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs md:text-sm font-semibold transition-all text-left cursor-pointer ${
                    isActive 
                      ? 'bg-white border border-slate-100/80 text-slate-900 shadow-sm font-bold' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/40'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${isActive ? tab.bgColor + " " + tab.color : 'bg-slate-200/50 text-slate-500'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="truncate">{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Core Content Grid Panel */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
            
            {/* LEFT PANELS: INPUT FORMS (Sub-Views based on Active Tab) */}
            <div className="lg:col-span-5 border-r border-slate-100 p-6 md:p-8 flex flex-col justify-between bg-slate-50/10">
              
              <div className="space-y-6">
                <div>
                  <span className={`text-[10px] uppercase font-bold tracking-wider font-mono px-2.5 py-1 rounded ${activeTab.bgColor} ${activeTab.color}`}>
                    PRODUKTIVITAS UMKM
                  </span>
                  <h3 className="text-lg font-bold font-heading text-slate-900 mt-3">
                    Input Data {activeTab.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {activeTab.description}
                  </p>
                </div>

                {/* Switch inputs based on tab */}
                {activeTab.id === "marketing" && (
                  <div className="space-y-4">
                    {/* Presets */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] text-slate-400 font-bold">Gunakan Contoh:</span>
                      <button 
                        onClick={() => fillSampleMarketing(1)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-indigo-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        🛍️ Mukena Satin
                      </button>
                      <button 
                        onClick={() => fillSampleMarketing(2)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-indigo-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        ☕ Es Kopi Senja
                      </button>
                    </div>

                    <div className="space-y-1">
                      <label id="lbl-mName" className="text-xs font-bold text-slate-700">Nama Produk</label>
                      <input 
                        aria-labelledby="lbl-mName"
                        type="text" 
                        value={mName} 
                        onChange={(e) => setMName(e.target.value)}
                        className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
                        placeholder="Misal: Sambal Cumi Asin Judes"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label id="lbl-mCat" className="text-xs font-bold text-slate-700">Kategori</label>
                      <input 
                        aria-labelledby="lbl-mCat"
                        type="text" 
                        value={mCategory} 
                        onChange={(e) => setMCategory(e.target.value)}
                        className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
                        placeholder="Misal: Kuliner / Kerajinan"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label id="lbl-mChan" className="text-xs font-bold text-slate-700">Media</label>
                        <select 
                          aria-labelledby="lbl-mChan"
                          value={mChannel} 
                          onChange={(e) => setMChannel(e.target.value)}
                          className="w-full text-xs md:text-sm bg-white border border-slate-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-indigo-500"
                        >
                          <option>Instagram Feed</option>
                          <option>WhatsApp Bisnis</option>
                          <option>TikTok Deskripsi</option>
                          <option>Facebook Ads</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label id="lbl-mTone" className="text-xs font-bold text-slate-700">Gaya Bahasa</label>
                        <select 
                          aria-labelledby="lbl-mTone"
                          value={mTone} 
                          onChange={(e) => setMTone(e.target.value)}
                          className="w-full text-xs md:text-sm bg-white border border-slate-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-indigo-500"
                        >
                          <option>Santai, Akrab, & Menggiurkan</option>
                          <option>Lucu, Relatable, Trendi Anak Muda</option>
                          <option>Sopan, Formal, & Terpercaya</option>
                          <option>Persuasif, Mendesak (Beli Sekarang)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label id="lbl-mDesc" className="text-xs font-bold text-slate-700">Keterangan Produk</label>
                      <textarea 
                        aria-labelledby="lbl-mDesc"
                        rows={4}
                        value={mDesc}
                        onChange={(e) => setMDesc(e.target.value)}
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                        placeholder="Tuliskan komposisi, keunggulan, harga, atau ukuran produk mu agar AI menghasilkan teks yang lengkap..."
                      />
                    </div>
                  </div>
                )}

                {activeTab.id === "finance" && (
                  <div className="space-y-4">
                    {/* Presets */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] text-slate-400 font-bold">Gunakan Contoh:</span>
                      <button 
                        onClick={() => fillSampleFinance(1)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-emerald-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        🍞 Jualan Martabak
                      </button>
                      <button 
                        onClick={() => fillSampleFinance(2)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-emerald-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        🧣 Omset Hijab
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <label id="lbl-fText" className="text-xs font-bold text-slate-700 flex items-center justify-between">
                        <span>Catatan Suara / Teks Alami</span>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Teks Bebas Bahasa Indonesia</span>
                      </label>
                      <textarea 
                        aria-labelledby="lbl-fText"
                        rows={8}
                        value={fText}
                        onChange={(e) => setFText(e.target.value)}
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg p-3 focus:outline-none focus:border-emerald-500 transition-colors resize-none leading-relaxed"
                        placeholder="Tulis transaksi kas mu apa saja hari ini seperti habis beli telur berapa kilo, dapet pelunasan berapa ratus ribu rupiah, dll..."
                      />
                    </div>
                    <div className="bg-emerald-50/40 p-3.5 rounded-xl border border-emerald-100/50 flex gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-emerald-800 leading-relaxed">
                        Teknologi <strong>Generative AI NLP</strong> memecah teks bebas menjadi entitas akuntansi formal, mengurangi kesalahan mengetik dalam pembukuan harian UMKM.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab.id === "chatbot" && (
                  <div className="space-y-4">
                    {/* Presets */}
                    <div className="flex items-center gap-2 flex-wrap text-left">
                      <span className="text-[10px] text-slate-400 font-bold">Profil Usaha Prasetel:</span>
                      <button 
                        onClick={() => fillSampleChatbot(1)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-blue-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        💐 Buket Bunga Florist
                      </button>
                      <button 
                        onClick={() => fillSampleChatbot(2)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-blue-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        🍜 Seblak Jogja
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <label id="lbl-sInfo" className="text-xs font-bold text-slate-700 flex items-center justify-between">
                        <span>Pengetahuan Dasar Toko (Knowledge Base)</span>
                        <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">Akurasi Bot</span>
                      </label>
                      <textarea 
                        aria-labelledby="lbl-sInfo"
                        rows={10}
                        value={storeInfo}
                        onChange={(e) => setStoreInfo(e.target.value)}
                        className="w-full text-xs font-mono bg-white border border-slate-200 rounded-lg p-3 focus:outline-none focus:border-blue-500 transition-colors resize-none leading-relaxed"
                        placeholder="Tuliskan sedetail mungkin tentang jam kerja, menu-menu makanan dan rentang harga, dsb agar bot pintar menjawab..."
                      />
                    </div>
                  </div>
                )}

                {activeTab.id === "export" && (
                  <div className="space-y-4">
                    {/* Presets */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] text-slate-400 font-bold">Gunakan Contoh:</span>
                      <button 
                        onClick={() => fillSampleExport(1)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-purple-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        🌾 Tempe Sagu Crips
                      </button>
                      <button 
                        onClick={() => fillSampleExport(2)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-purple-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        🧴 Sabun VCO Herbal
                      </button>
                    </div>

                    <div className="space-y-1">
                      <label id="lbl-eTarget" className="text-xs font-bold text-slate-700">Negara Tujuan Ekspor</label>
                      <select 
                        aria-labelledby="lbl-eTarget"
                        value={eTarget} 
                        onChange={(e) => setETarget(e.target.value)}
                        className="w-full text-sm bg-white border border-slate-200 rounded-lg px-2.5 py-2 focus:outline-none focus:border-purple-500"
                      >
                        <option>Jepang</option>
                        <option>Korea Selatan</option>
                        <option>Amerika Serikat</option>
                        <option>Jerman (Uni Eropa)</option>
                        <option>Arab Saudi (Timur Tengah)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label id="lbl-eDesc" className="text-xs font-bold text-slate-700">Detail Produk & Nilai Lokal (Bahasa Indonesia)</label>
                      <textarea 
                        aria-labelledby="lbl-eDesc"
                        rows={7}
                        value={eDesc}
                        onChange={(e) => setEDesc(e.target.value)}
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-purple-500 transition-colors resize-none leading-relaxed"
                        placeholder="Berikan info rempah, warisan asli kearifan lokal, ramah lingkungan, bahan baku murni, dsb..."
                      />
                    </div>
                  </div>
                )}

                {activeTab.id === "analytics" && (
                  <div className="space-y-4">
                    {/* Presets */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] text-slate-400 font-bold">Profil UMKM Penjualan:</span>
                      <button 
                        onClick={() => fillSampleAnalytics(1)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-amber-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        🏬 Toko Kelontong
                      </button>
                      <button 
                        onClick={() => fillSampleAnalytics(2)} 
                        className="text-[11px] bg-white border border-slate-200 hover:border-amber-300 text-slate-600 px-2 py-1 rounded transition-all cursor-pointer"
                      >
                        🏍️ Usaha Cuci Motor
                      </button>
                    </div>

                    <div className="space-y-1">
                      <label id="lbl-aCat" className="text-xs font-bold text-slate-700">Jenis Usaha Kategori</label>
                      <input 
                        aria-labelledby="lbl-aCat"
                        type="text" 
                        value={aCategory} 
                        onChange={(e) => setACategory(e.target.value)}
                        className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-amber-500 transition-colors"
                        placeholder="Misal: Kedai Kopi Susu / Warung Mie"
                      />
                    </div>

                    <div className="space-y-1">
                      <label id="lbl-aBase" className="text-xs font-bold text-slate-700 flex items-center justify-between">
                        <span>Data Catatan Transaksi Mingguan</span>
                        <span className="text-[9px] text-slate-400">Pola per Hari</span>
                      </label>
                      <textarea 
                        aria-labelledby="lbl-aBase"
                        rows={7}
                        value={aBaseline}
                        onChange={(e) => setABaseline(e.target.value)}
                        className="w-full text-xs font-mono bg-white border border-slate-200 rounded-lg p-3 focus:outline-none focus:border-amber-500 transition-colors resize-none leading-relaxed"
                        placeholder="Senin: 100 ribu..."
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Form Bottom Action trigger (Doesn't show for Chatbot as that has separate send loop) */}
              <div className="pt-6 border-t border-slate-100 mt-6">
                {activeTab.id !== "chatbot" ? (
                  <button
                    onClick={handleAIAction}
                    disabled={loading}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md text-white cursor-pointer ${
                      loading 
                        ? "bg-slate-400 cursor-not-allowed" 
                        : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-100"
                    }`}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Menganalisis dengan Gemini AI...</span>
                      </>
                    ) : (
                      <>
                        <img
                          src="/bantuai2.png"
                          alt="BantuAI"
                          className="w-20 h-20"
                          loading="lazy"
                        />
                        <span>Hasilkan dengan AI</span>
                      </>
                    )}
                  </button>
                ) : (
                  <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100/50 flex gap-2">
                    <ShieldCheck className="w-4.5 h-4.5 text-blue-600 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-blue-900 leading-relaxed">
                      <strong>Siap diuji coba!</strong> Masukkan detail tokomu di atas, lalu mulai chat interaktif dengan simulated asisten WhatsApp di panel sebelah kanan.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT PANELS: INTERACTIVE OUTPUT PREVIEWS */}
            <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between bg-slate-50/30">
              
              {/* Output status container */}
              <div className="flex-1 flex flex-col h-full justify-between">
                
                {/* 1. MARKETING TAB PREVIEW */}
                {activeTab.id === "marketing" && (
                  <div className="flex flex-col h-full justify-between gap-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                        <h4 className="text-sm font-bold text-slate-900 font-heading">Hasil Copywriting & Konten Pemasaran</h4>
                      </div>
                      
                      {marketingResult && (
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => copyToClipboard(marketingResult)}
                            className="flex items-center gap-1.5 text-xs text-indigo-600 bg-indigo-50 hover:bg-indigo-100 font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Tersalin!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Salin Teks</span>
                              </>
                            )}
                          </button>
                          <button
                            onClick={downloadMarketingPdf}
                            className="flex items-center gap-1.5 text-xs text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 bg-white border border-slate-100 rounded-xl p-5 min-h-[300px] overflow-y-auto max-h-[420px] shadow-sm">
                      {error && (
                        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-lg text-xs leading-relaxed flex gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}
                      
                      {marketingResult ? (
                        <div className="space-y-1 select-text">
                          {renderFormattedText(marketingResult)}
                        </div>
                      ) : !loading ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-400">
                          <div className="p-3 bg-slate-50 rounded-full mb-3 text-slate-350 border border-slate-100">
                            <PenTool className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-semibold text-slate-500">Belum Ada Konten</span>
                          <span className="text-[11px] text-slate-400 mt-1 max-w-sm">Informasi produk akan diolah oleh AI menjadi headline, body copy, hashtags, dan rekomendasi visual.</span>
                        </div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400">
                          <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mb-2" />
                          <span className="text-xs font-bold text-slate-600">AI sedang menyusun konten kreatif...</span>
                          <span className="text-[10px] text-slate-400 mt-1 italic animate-pulse">"Meracik kata-kata persuasif paling menjual untuk pasar lokal"</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. FINANCIAL TAB PREVIEW */}
                {activeTab.id === "finance" && (
                  <div className="flex flex-col h-full justify-between gap-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                        <h4 className="text-sm font-bold text-slate-900 font-heading">Hasil Uraian Akuntansi AI</h4>
                      </div>
                      
                      {financeResult && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={downloadFinancePdf}
                            className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 hover:bg-emerald-100 font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100/50 px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                            Format Akuntansi Valid
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 bg-white border border-slate-100 rounded-xl p-5 min-h-[300px] overflow-y-auto max-h-[420px] shadow-sm">
                      {error && (
                        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-lg text-xs leading-relaxed flex gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      {financeResult ? (
                        <div className="space-y-5">
                          {/* Summary cards row */}
                          <div className="grid grid-cols-3 gap-3">
                            <div className="bg-emerald-50/50 border border-emerald-100 p-3 rounded-lg text-left">
                              <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Total Pemasukan</span>
                              <span className="block text-sm md:text-base font-extrabold text-emerald-700 font-mono mt-1">
                                Rp {financeResult.summary?.totalIncome?.toLocaleString('id-ID')}
                              </span>
                            </div>
                            <div className="bg-rose-50/50 border border-rose-100 p-3 rounded-lg text-left">
                              <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wider">Total Pengeluaran</span>
                              <span className="block text-sm md:text-base font-extrabold text-rose-700 font-mono mt-1">
                                Rp {financeResult.summary?.totalOutcome?.toLocaleString('id-ID')}
                              </span>
                            </div>
                            <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg text-left">
                              <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider">Laba Bersih</span>
                              <span className={`block text-sm md:text-base font-extrabold font-mono mt-1 ${
                                (financeResult.summary?.netProfit >= 0) ? "text-indigo-600" : "text-rose-600"
                              }`}>
                                Rp {financeResult.summary?.netProfit?.toLocaleString('id-ID')}
                              </span>
                            </div>
                          </div>

                          {/* Overview card */}
                          <div className="p-3 bg-indigo-50/30 rounded-lg border border-indigo-100/50 text-left">
                            <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider">Analisis Singkat AI</span>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              {financeResult.summary?.overview}
                            </p>
                          </div>

                          {/* Detail transactions table */}
                          <div className="space-y-2 text-left">
                            <span className="text-xs font-bold text-slate-800">Uraian Transaksi</span>
                            <div className="overflow-x-auto border border-slate-100 rounded-lg">
                              <table className="w-full text-xs">
                                <thead className="bg-slate-50 border-b border-slate-100">
                                  <tr>
                                    <th className="px-3 py-2 text-left text-slate-500 font-bold">Waktu</th>
                                    <th className="px-3 py-2 text-left text-slate-500 font-bold">Uraian Transaksi</th>
                                    <th className="px-3 py-2 text-left text-slate-500 font-bold">Jenis</th>
                                    <th className="px-3 py-2 text-right text-slate-500 font-bold">Kategori</th>
                                    <th className="px-3 py-2 text-right text-slate-500 font-bold">Jumlah</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {financeResult.transactions?.map((item: any, idx: number) => (
                                    <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/30">
                                      <td className="px-3 py-2 text-slate-400 font-medium whitespace-nowrap">{item.date}</td>
                                      <td className="px-3 py-2 text-slate-700 font-semibold">{item.description}</td>
                                      <td className="px-3 py-2">
                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                                          item.type === 'pemasukan' 
                                            ? 'bg-emerald-50 text-emerald-700' 
                                            : 'bg-rose-50 text-rose-700'
                                        }`}>
                                          {item.type}
                                        </span>
                                      </td>
                                      <td className="px-3 py-2 text-right text-slate-500 italic whitespace-nowrap">{item.category}</td>
                                      <td className="px-3 py-2 text-right font-extrabold font-mono text-slate-800 whitespace-nowrap">
                                        Rp {item.amount?.toLocaleString('id-ID')}
                                      </td>
                                    </tr>
                                  ))}
                                  {(!financeResult.transactions || financeResult.transactions.length === 0) && (
                                    <tr>
                                      <td colSpan={5} className="text-center py-4 text-slate-400">Tidak ada item transaksi terklasifikasi</td>
                                    </tr>
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      ) : !loading ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-400">
                          <div className="p-3 bg-slate-50 rounded-full mb-3 text-slate-350 border border-slate-100">
                            <Wallet className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-semibold text-slate-500">Belum Ada Analisis Keuangan</span>
                          <span className="text-[11px] text-slate-400 mt-1 max-w-sm">Tuliskan kas harian dengan bahasa bebas. AI mendaftarkan pengeluaran, menghitung laba bersih, dan memberi saran kondisi keuangan.</span>
                        </div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400">
                          <Loader2 className="w-8 h-8 animate-spin text-emerald-600 mb-2" />
                          <span className="text-xs font-bold text-slate-600">AI sedang menguraikan angka...</span>
                          <span className="text-[10px] text-slate-400 mt-1 italic animate-pulse">"Melakukan kalkulasi laba bersih & klasifikasi pos akuntansi"</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 3. CHATBOT TAB PREVIEW */}
                {activeTab.id === "chatbot" && (
                  <div className="flex flex-col h-full justify-between gap-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                        <h4 className="text-xs md:text-sm font-bold text-slate-900 font-heading">Mock Simulasi WhatsApp Business Chat</h4>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {chatBotMessages.length > 0 && (
                          <button
                            onClick={downloadChatbotPdf}
                            className="flex items-center gap-1.5 text-xs text-blue-700 bg-blue-50 hover:bg-blue-100 font-semibold px-2.5 py-0.5 rounded transition-all cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                        )}
                        <button 
                          onClick={() => {
                            setChatBotMessages([
                              { sender: "assistant", text: "Halo Kak! Ada yang bisa kami bantu seputar pesanan di toko? 😊" }
                            ]);
                          }}
                          className="flex items-center gap-1.5 text-xs text-blue-600 bg-blue-50 hover:bg-blue-100 font-semibold px-2 py-0.5 rounded transition-all cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3" />
                          <span>Mulai Ulang Chat</span>
                        </button>
                      </div>
                    </div>

                    {/* WhatsApp Body Simulation */}
                    <div className="flex-1 bg-slate-100 rounded-xl border border-slate-200 shadow-inner flex flex-col h-[350px] overflow-hidden justify-between">
                      
                      {/* WA Header Profile */}
                      <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow-md">
                        <div className="flex items-center gap-3 text-left">
                          <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center font-bold text-xs text-slate-800 shrink-0">
                            UMKM
                          </div>
                          <div>
                            <span className="block text-xs font-bold truncate max-w-[180px]">BantuAI Shop Assist</span>
                            <span className="block text-[9px] text-[#25d366] font-semibold">● Online dan Siaga</span>
                          </div>
                        </div>
                        <span className="text-[10px] bg-white/10 text-white rounded-full px-2.5 py-0.5 font-bold uppercase font-mono tracking-widest">WA SIMULASI</span>
                      </div>

                      {/* Messages Area */}
                      <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col select-text bg-[#efeae2]">
                        {chatBotMessages.map((msg, idx) => {
                          const isAI = msg.sender === "assistant";
                          return (
                            <div 
                              key={idx} 
                              className={`max-w-[75%] rounded-lg p-3 text-xs leading-relaxed shadow-sm text-left ${
                                isAI 
                                  ? 'bg-white text-slate-800 self-start rounded-tl-none' 
                                  : 'bg-[#dcf8c6] text-slate-800 self-end rounded-tr-none font-medium'
                              }`}
                            >
                              <p>{msg.text}</p>
                              <span className="block text-[8px] text-slate-400 text-right mt-1 font-mono">
                                2026-05-21
                              </span>
                            </div>
                          );
                        })}

                        {/* Bot typing simulator */}
                        {botTyping && (
                          <div className="bg-white text-slate-800 self-start rounded-lg rounded-tl-none p-3 shadow-sm text-xs flex items-center gap-1.5 leading-none">
                            <span className="text-[10px] text-slate-400 italic font-medium">Asisten sedang membalas...</span>
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                          </div>
                        )}
                      </div>

                      {/* Chat Input form */}
                      <form onSubmit={handleSendChat} className="bg-slate-50 border-t border-slate-200 p-2.5 flex items-center gap-2">
                        <input 
                          type="text"
                          value={newChatMsg}
                          onChange={(e) => setNewChatMsg(e.target.value)}
                          placeholder="Bertanyalah: 'Misi, bisa order donat isi 6?'"
                          className="flex-1 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#075e54] text-slate-800"
                        />
                        <button 
                          type="submit" 
                          aria-label="Kirim ke asisten virtual"
                          className="p-2.5 bg-[#128c7e] text-white rounded-full hover:bg-[#075e54] shadow-sm cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>

                    </div>
                  </div>
                )}

                {/* 4. EXPANSION EXPORT TAB PREVIEW */}
                {activeTab.id === "export" && (
                  <div className="flex flex-col h-full justify-between gap-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
                        <h4 className="text-sm font-bold text-slate-900 font-heading">Hasil Strategi & Deskripsi Ekspor Pasar {eTarget}</h4>
                      </div>
                      
                      {exportResult && (
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => copyToClipboard(exportResult)}
                            className="flex items-center gap-1.5 text-xs text-purple-600 bg-purple-50 hover:bg-purple-100 font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Tersalin!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Salin Teks</span>
                              </>
                            )}
                          </button>
                          <button
                            onClick={downloadExportPdf}
                            className="flex items-center gap-1.5 text-xs text-purple-700 bg-purple-50 hover:bg-purple-100 font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 bg-white border border-slate-100 rounded-xl p-5 min-h-[300px] overflow-y-auto max-h-[420px] shadow-sm">
                      {error && (
                        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-lg text-xs leading-relaxed flex gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      {exportResult ? (
                        <div className="space-y-1 select-text">
                          {renderFormattedText(exportResult)}
                        </div>
                      ) : !loading ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-400">
                          <div className="p-3 bg-slate-50 rounded-full mb-3 text-slate-350 border border-slate-100">
                            <Globe className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-semibold text-slate-500">Belum Ada Analisis Ekspor</span>
                          <span className="text-[11px] text-slate-400 mt-1 max-w-sm">Masukkan deskripsi produk dalam bahasa Indonesia dan pilih target. AI menyusun brand storytelling kharisma budaya Indonesia dalam bahasa sasaran & rincian dokumen wajib.</span>
                        </div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400">
                          <Loader2 className="w-8 h-8 animate-spin text-purple-600 mb-2" />
                          <span className="text-xs font-bold text-slate-600 font-heading">AI sedang menyiapkan strategi ekspor...</span>
                          <span className="text-[10px] text-slate-400 mt-1 italic animate-pulse">"Meriset sertifikasi, perijinan, preferensi estetika pasar tujuan, dan menerjemahkan deskripsi."</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 5. PREDICTIVE ANALYTICS TAB PREVIEW */}
                {activeTab.id === "analytics" && (
                  <div className="flex flex-col h-full justify-between gap-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                        <h4 className="text-sm font-bold text-slate-900 font-heading">Hasil Analitis Penjualan & Proyeksi AI</h4>
                      </div>
                      
                      {analyticsResult && (
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => copyToClipboard(analyticsResult)}
                            className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 hover:bg-amber-100 font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Tersalin!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Salin Teks</span>
                              </>
                            )}
                          </button>
                          <button
                            onClick={downloadAnalyticsPdf}
                            className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 hover:bg-amber-100 font-semibold px-2.5 py-1 rounded transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download PDF</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 bg-white border border-slate-100 rounded-xl p-5 min-h-[300px] overflow-y-auto max-h-[420px] shadow-sm">
                      {error && (
                        <div className="p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-lg text-xs leading-relaxed flex gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{error}</span>
                        </div>
                      )}

                      {analyticsResult ? (
                        <div className="space-y-1 select-text">
                          <div className="p-3.5 bg-amber-50/50 rounded-xl border border-amber-100 text-left mb-6 flex gap-2">
                            <TrendingUp className="w-4.5 h-4.5 text-amber-700 shrink-0 mt-0.5" />
                            <p className="text-[11px] text-amber-900 leading-relaxed font-medium">
                              <strong>Kecerdasan Prediktif Diaktifkan:</strong> Perencanaan persediaan bahan baku berdasarkan dinamika musiman mencegah sisa logistik tersumbat di gudang.
                            </p>
                          </div>
                          {renderFormattedText(analyticsResult)}
                        </div>
                      ) : !loading ? (
                        <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-400">
                          <div className="p-3 bg-slate-50 rounded-full mb-3 text-slate-350 border border-slate-100">
                            <BarChart3 className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-semibold text-slate-500">Belum Ada Proyeksi Analitik</span>
                          <span className="text-[11px] text-slate-400 mt-1 max-w-sm">Daftarkan estimasi performa kas tokomu per-hari. AI memprediksi perkembangan tren, menyarankan hari belanja aman (stok kritis), dan tips optimasi hari sepi.</span>
                        </div>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400">
                          <Loader2 className="w-8 h-8 animate-spin text-amber-600 mb-2" />
                          <span className="text-xs font-bold text-slate-600">AI sedang melakukan riset pasar...</span>
                          <span className="text-[10px] text-slate-400 mt-1 italic animate-pulse">"Mengkalkulasi tren harian, persentase deviasi, dan menyusun resep operasional hemat modal."</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
