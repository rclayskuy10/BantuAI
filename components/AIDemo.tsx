'use client';

import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import {
  PenTool,
  Wallet,
  MessageSquare,
  Globe,
  BarChart3,
  Send,
  Loader2,
  Copy,
  Check,
  RefreshCw,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  Download,
  Sparkles,
  Wand2,
  CheckCircle2
} from 'lucide-react';
import ModernSelect from '@/components/ui/ModernSelect';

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
    name: "Studio Konten AI",
    description: "Buat strategi konten, caption, dan ide visual siap pakai.",
    icon: PenTool,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50/60",
    borderColor: "border-indigo-100"
  },
  {
    id: "finance",
    name: "Keuangan Cerdas",
    description: "Ubah transaksi harian menjadi ringkasan keuangan instan.",
    icon: Wallet,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50/60",
    borderColor: "border-emerald-100"
  },
  {
    id: "chatbot",
    name: "Latihan Balas Pesan Pelanggan",
    description: "Latihan cara membalas pesan pelanggan berbasis data bisnis.",
    icon: MessageSquare,
    color: "text-blue-600",
    bgColor: "bg-blue-50/60",
    borderColor: "border-blue-100"
  },
  {
    id: "export",
    name: "Ekspor Cerdas",
    description: "Optimalkan deskripsi dan positioning produk untuk pasar global.",
    icon: Globe,
    color: "text-purple-600",
    bgColor: "bg-purple-50/60",
    borderColor: "border-purple-100"
  },
  {
    id: "analytics",
    name: "Analitik Prediktif",
    description: "Prediksi tren penjualan dan rekomendasi stok lebih awal.",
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

interface MarketingSections {
  headline: string[];
  caption: string[];
  hook: string[];
  cta: string[];
  hashtags: string[];
  visuals: string[];
  tone: string[];
}

type PdfMode = 'marketing' | 'finance' | 'chatbot' | 'export' | 'analytics';

export default function AIDemo({ activeTabIdx, setActiveTabIdx }: AIDemoProps) {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pdfRef = useRef<HTMLDivElement | null>(null);
  const [pdfMode, setPdfMode] = useState<PdfMode | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  // Core API results state
  const [marketingResult, setMarketingResult] = useState<string>("");
  const [financeResult, setFinanceResult] = useState<any>(null);
  const [financeGeneratedAt, setFinanceGeneratedAt] = useState<Date | null>(null);
  const [exportResult, setExportResult] = useState<string>("");
  const [analyticsResult, setAnalyticsResult] = useState<string>("");

  // Chatbot state
  const [storeInfo, setStoreInfo] = useState<string>(
    "Nama Toko: Kerupuk Kemplang Cik Nur\nProduk: Kemplang Panggang Asli Palembang (Rp 25.000 per bungkus), Sambal Nanas Terasi Pedas (Rp 10.000).\nCara Order: Kirim Nama, Alamat, dan Jumlah pesanan ke admin. Pengiriman gratis minimal beli 4 bungkus se-Palembang.\nOperasional: Setiap hari jam 08:00 - 18:00 WIB."
  );
  const [chatBotMessages, setChatBotMessages] = useState<any[]>([
    {
      sender: "assistant",
      text: "Halo! Saya asisten virtual toko Cik Nur. Ada yang bisa kami bantu terkait produk Kemplang panggang kami?"
    }
  ]);
  const [newChatMsg, setNewChatMsg] = useState("");
  const [botTyping, setBotTyping] = useState(false);

  // Marketing form state
  const [mName, setMName] = useState("Sambal Cumi Judes Mamah Euis");
  const [mCategory, setMCategory] = useState("Kuliner Makanan Pedas");
  const [mDesc, setMDesc] = useState(
    "Sambal ulek rumahan dengan potongan cumi asin segar yang melimpah, pedas cabai rawit merah segar murni, tanpa bahan pengawet, dikemas dalam botol kedap udara 200 gram."
  );
  const [mChannel, setMChannel] = useState("Instagram Feed");
  const [mTone, setMTone] = useState("Santai, Akrab, & Menggiurkan");

  // Finance form state
  const [fText, setFText] = useState(
    "hari ini dapet omset penjualan jualan sambal Rp 450.000, trus tadi siang beli cabai rawit basah 2kg seharga Rp 120.000, bayar gas tabung Rp 25.000, sama dapet tips dari langganan baik hati Rp 10.000"
  );

  // Export form state
  const [eDesc, setEDesc] = useState(
    "Gula Aren Semut Organik (Organic Coconut Palm Sugar) murni hasil sadapan petani lokal di Banyumas. Kering, kadar air di bawah 2%, butiran halus mudah larut, tanpa bahan kimia pengawet, sertifikasi organik Indonesia."
  );
  const [eTarget, setETarget] = useState("Jepang");

  // Analytics form state
  const [aCategory, setACategory] = useState("Warung Kopi & Roti Bakar");
  const [aBaseline, setABaseline] = useState(
    "Senin: Rp 150.000 (Rame pagi karena sarapan)\nSelasa: Rp 120.000 (Hari sepi)\nRabu: Rp 140.000\nKamis: Rp 210.000 (Promo Ojol Rp 20.000 potongan)\nJumat: Rp 280.000 (Banyak nongkrong sore)\nSabtu: Rp 490.000 (Malam minggu puncak rame)\nMinggu: Rp 350.000 (Rame setelah aktivitas olahraga pagi)"
  );

  const activeTab = tabs[activeTabIdx];

  const ctaConfig = {
    marketing: {
      label: "Generate Copywriting",
      helper: "Headline, caption, CTA, dan ide visual siap pakai",
      gradient: "from-indigo-500 via-violet-500 to-slate-900"
    },
    finance: {
      label: "Ringkas Keuangan AI",
      helper: "Rangkum pemasukan, pengeluaran, dan laba bersih",
      gradient: "from-emerald-500 via-teal-500 to-slate-900"
    },
    export: {
      label: "Susun Strategi Ekspor",
      helper: "Positioning global dan kebutuhan ekspor",
      gradient: "from-purple-500 via-fuchsia-500 to-slate-900"
    },
    analytics: {
      label: "Buat Prediksi AI",
      helper: "Analisis tren dan rekomendasi stok",
      gradient: "from-amber-500 via-orange-500 to-slate-900"
    }
  };

  const activeCta = ctaConfig[activeTab.id as keyof typeof ctaConfig] ?? ctaConfig.marketing;

  const fieldBase =
    "w-full rounded-2xl border border-slate-200/80 bg-white/85 px-3 pb-2 pt-6 text-sm text-slate-900 shadow-sm transition focus:border-slate-900/30 focus:outline-none focus:ring-2 focus:ring-slate-200/60";
  const textAreaBase =
    "w-full rounded-2xl border border-slate-200/80 bg-white/85 px-3 pb-3 pt-6 text-sm text-slate-900 shadow-sm transition focus:border-slate-900/30 focus:outline-none focus:ring-2 focus:ring-slate-200/60 resize-none";
  const labelBase =
    "absolute left-3 top-2 z-10 rounded-full bg-white/85 px-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600";
  const helperBase = "text-xs text-slate-700 font-semibold leading-relaxed";

  const parseMarketingSections = (text: string): MarketingSections => {
    const base: MarketingSections = {
      headline: [],
      caption: [],
      hook: [],
      cta: [],
      hashtags: [],
      visuals: [],
      tone: []
    };

    if (!text) return base;

    const sections: Record<string, string[]> = {
      headline: [],
      caption: [],
      hook: [],
      cta: [],
      hashtags: [],
      visuals: [],
      tone: []
    };

    const normalizeKey = (title: string) => {
      const key = title.toLowerCase();
      if (key.includes("headline")) return "headline";
      if (key.includes("caption")) return "caption";
      if (key.includes("hook")) return "hook";
      if (key.includes("cta")) return "cta";
      if (key.includes("hashtag")) return "hashtags";
      if (key.includes("visual")) return "visuals";
      if (key.includes("tone")) return "tone";
      return "";
    };

    let current = "";
    text.split(/\r?\n/).forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) return;
      const headingMatch = line.match(/^#{1,6}\s*(.+)$/);
      if (headingMatch) {
        current = normalizeKey(headingMatch[1]);
        return;
      }

      if (!current) return;
      const cleaned = line.replace(/^[-*\d\.\)\s]+/, "").trim();
      if (cleaned) sections[current].push(cleaned);
    });

    const normalizeList = (items: string[]) => items.map((item) => item.trim()).filter(Boolean);
    const unique = (items: string[]) => Array.from(new Set(items));

    const hashtags = unique(
      normalizeList(sections.hashtags).flatMap((line) => {
        const matches = line.match(/#[\w-]+/g);
        if (matches?.length) return matches;
        return line
          .split(/[\s,]+/)
          .map((token) => token.trim())
          .filter(Boolean)
          .map((token) => (token.startsWith("#") ? token : `#${token}`));
      })
    );

    const tone = unique(
      normalizeList(sections.tone).flatMap((line) =>
        line
          .split(/[,/]/)
          .map((token) => token.trim())
          .filter(Boolean)
      )
    );

    return {
      headline: normalizeList(sections.headline),
      caption: normalizeList(sections.caption),
      hook: normalizeList(sections.hook),
      cta: normalizeList(sections.cta),
      hashtags,
      visuals: normalizeList(sections.visuals),
      tone
    };
  };

  const marketingSections = useMemo(() => parseMarketingSections(marketingResult), [marketingResult]);
  const hasStructuredMarketing =
    marketingSections.headline.length > 0 ||
    marketingSections.caption.length > 0 ||
    marketingSections.hook.length > 0 ||
    marketingSections.cta.length > 0 ||
    marketingSections.hashtags.length > 0 ||
    marketingSections.visuals.length > 0 ||
    marketingSections.tone.length > 0;

  const headlinePrimary = marketingSections.headline[0] || "";
  const headlineVariants = marketingSections.headline.slice(1);
  const captionText = marketingSections.caption.join(" ");
  const hookText = marketingSections.hook.join(" ");
  const ctaItems = marketingSections.cta.length
    ? marketingSections.cta
    : ["Ajak audiens mencoba produk hari ini dengan penawaran terbaik."];
  const hashtagItems = marketingSections.hashtags.length
    ? marketingSections.hashtags
    : ["#BantuAI", "#UMKM", "#ProdukLokal", "#BisnisNaik", "#KulinerPremium"];
  const visualItems = marketingSections.visuals.length
    ? marketingSections.visuals
    : [
        "Tampilkan close-up tekstur produk dengan pencahayaan natural.",
        "Gunakan background netral dan props kecil agar terlihat premium.",
        "Ambil angle 45 derajat untuk menonjolkan detail kemasan.",
        "Tambahkan elemen lifestyle ringan seperti tangan memegang produk."
      ];
  const toneItems = marketingSections.tone.length ? marketingSections.tone : [mTone];

  const fillSampleMarketing = (sampleNum: number) => {
    if (sampleNum === 1) {
      setMName("Mukena Silk Premium Malika");
      setMCategory("Busana Muslimah Premium");
      setMDesc(
        "Mukena berbahan sutra satin berkualitas tinggi, adem di kulit, jahitan tepi eksklusif, dihiasi renda rajut mewah dan tas genggam elegan. Cocok untuk mahar pernikahan maupun ibadah harian."
      );
      setMChannel("Instagram Feed / Ads");
      setMTone("Anggun, Menyentuh Hati, & Eksklusif");
    } else if (sampleNum === 2) {
      setMName("Kopi Susu Gula Aren Botolan 'Senja'");
      setMCategory("Minuman Kekinian");
      setMDesc(
        "Kopi espreso susu segar dipadu gula aren cair organik premium murni. Manis pas, tidak bikin kembung, dikemas botol kaca 250ml ramah lingkungan."
      );
      setMChannel("TikTok Reels");
      setMTone("Lucu, Relatable, Trendi Anak Muda");
    }
  };

  const fillSampleFinance = (sampleNum: number) => {
    if (sampleNum === 1) {
      setFText(
        "beli tepung terigu segitiga biru 5 kg abis Rp 65.000, beli margarin kiloan Rp 42.000, lalu laku martabak keju susu sebanyak 15 porsi dapet omset Rp 375.000, sama bayar upah harian asisten pembantu Rp 50.000"
      );
    } else if (sampleNum === 2) {
      setFText(
        "omset penjualan jilbab motif hari ini Rp 1.200.000, bayar sewa space harian Rp 100.000, beli packing ziplock estetik Rp 45.000, trus ada biaya kembalian kurir ojol yang rugi Rp 12.000"
      );
    }
  };

  const fillSampleExport = (sampleNum: number) => {
    if (sampleNum === 1) {
      setEDesc(
        "Keripik Tempe Sagu renyah tipis bebas gluten dengan rasa original gurih ketumbar. Diproduksi rumahan higienis menggunakan kedelai non-GMO berkualitas super."
      );
      setETarget("Amerika Serikat");
    } else if (sampleNum === 2) {
      setEDesc(
        "Sabun Herbal Batang Kelapa Organik hasil saponifikasi kelapa murni (VCO) dicampur lulur kunyit alami dan madu hutan sumatera untuk mencerahkan kulit sensitif."
      );
      setETarget("Korea Selatan");
    }
  };

  const fillSampleAnalytics = (sampleNum: number) => {
    if (sampleNum === 1) {
      setACategory("Toko Kelontong Berkah");
      setABaseline(
        "Senin: Penjualan Rp 600.000 (pembelian beras mingguan)\nSelasa: Penjualan Rp 450.000\nRabu: Penjualan Rp 480.000\nKamis: Penjualan Rp 400.000 (hari distributor datang)\nJumat: Penjualan Rp 650.000\nSabtu: Penjualan Rp 920.000 (Peak belanja mingguan perumahan)\nMinggu: Penjualan Rp 700.000"
      );
    } else if (sampleNum === 2) {
      setACategory("Jasa Cuci Motor & Helm 'Clink'");
      setABaseline(
        "Senin: Cuci 12 motor (Rp 180.000)\nSelasa: Cuci 8 motor (Rp 120.000)\nRabu: Cuci 10 motor (Rp 150.000)\nKamis: Cuci 7 motor (Rp 105.000)\nJumat: Cuci 15 motor (Rp 225.000)\nSabtu: Cuci 35 motor (Rp 525.000 - antrean panjang)\nMinggu: Cuci 40 motor (Rp 600.000 - peak akhir pekan)"
      );
    }
  };

  const fillSampleChatbot = (sampleNum: number) => {
    if (sampleNum === 1) {
      setStoreInfo(
        "Nama Toko: Buket Bunga Estetik 'FloraFloria'\nProduk: Buket bunga mawar segar mulai Rp 80.000, Hand Bouquet wisuda kering premium Rp 125.000, Custom papan akrilik Rp 50.000.\nKetentuan: Order minim H-2 wisuda. Pengiriman instan ojol dari Kebayoran Baru.\nOperasional: Senin-Sabtu 09:00 - 17:00 WIB."
      );
      setChatBotMessages([
        {
          sender: "assistant",
          text: "Halo! FloraFloria di sini. Ada yang bisa kami bantu terkait buket mawar segar atau kebutuhan wisuda?"
        }
      ]);
    } else if (sampleNum === 2) {
      setStoreInfo(
        "Nama Toko: Seblak Judes Prasmanan Pawon Mba Dian\nProduk: Prasmanan seblak 30+ topping mulai dari Rp 1.000 (kerupuk, bakso, ceker, cilok, jamur, crabstick, tulang rangu, dumpling keju).\nAlamat: Jalan Merpati No. 5, Sleman, Yogyakarta.\nOperasional: Selasa-Minggu jam 11:00 - 20:00 WIB (Senin Tutup)."
      );
      setChatBotMessages([
        { sender: "assistant", text: "Halo! Ada yang bisa kami bantu terkait menu seblak prasmanan Pawon Mba Dian?" }
      ]);
    }
  };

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
        throw new Error(data.error || "Terjadi kesalahan pada respons server.");
      }

      if (activeTab.id === "marketing") {
        setMarketingResult(data.result);
      } else if (activeTab.id === "finance") {
        setFinanceResult(data.result);
        setFinanceGeneratedAt(new Date());
      } else if (activeTab.id === "export") {
        setExportResult(data.result);
      } else if (activeTab.id === "analytics") {
        setAnalyticsResult(data.result);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Tidak dapat menghubungi layanan AI.");
    } finally {
      setLoading(false);
    }
  };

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
        throw new Error(data.error || "Simulasi gagal merespons.");
      }

      setChatBotMessages([
        ...updatedMessages,
        { sender: "assistant", text: data.result }
      ]);
    } catch (err: any) {
      console.error(err);
      setChatBotMessages([
        ...updatedMessages,
        { sender: "assistant", text: "Maaf, layanan sedang sibuk. Silakan coba lagi." }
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

  const pdfGradientByMode: Record<PdfMode, string> = {
    marketing: 'from-indigo-500 via-violet-500 to-slate-900',
    finance: 'from-emerald-500 via-teal-500 to-slate-900',
    chatbot: 'from-sky-500 via-indigo-500 to-slate-900',
    export: 'from-purple-500 via-fuchsia-500 to-slate-900',
    analytics: 'from-amber-500 via-orange-500 to-slate-900'
  };

  const extractHighlights = (text: string, maxItems = 4) => {
    if (!text) return [] as string[];
    const lines = text
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const bullets = lines
      .filter((line) => /^[-*]/.test(line) || /^\d+[\.)]/.test(line))
      .map((line) => line.replace(/^[-*\d\.)\s]+/, '').trim())
      .filter(Boolean);
    if (bullets.length > 0) return bullets.slice(0, maxItems);
    return lines.slice(0, maxItems);
  };

  const waitForPdfRender = () =>
    new Promise((resolve) => {
      requestAnimationFrame(() => {
        setTimeout(resolve, 80);
      });
    });

  const exportPdfWithTemplate = async (mode: PdfMode) => {
    if (isExportingPdf) return;
    setError(null);
    setIsExportingPdf(true);
    setPdfMode(mode);

    try {
      await waitForPdfRender();

      const element = pdfRef.current;
      if (!element) {
        setError("Gagal menyiapkan PDF. Coba lagi setelah halaman selesai dimuat.");
        return;
      }

      const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      await new Promise<void>((resolve) => {
        doc.html(element, {
          margin: [28, 28, 28, 28],
          autoPaging: 'text',
          html2canvas: {
            scale: 0.86,
            useCORS: true,
            backgroundColor: '#f8fafc'
          },
          callback: (pdf) => {
            pdf.save(buildPdfFileName(mode));
            resolve();
          }
        });
      });
    } catch (err: any) {
      console.error(err);
      setError("Gagal mengekspor PDF. Pastikan dependensi html2canvas sudah terpasang.");
    } finally {
      setIsExportingPdf(false);
      setPdfMode(null);
    }
  };

  const formatCurrency = (value?: number) => {
    if (typeof value !== 'number') return '-';
    return `Rp ${value.toLocaleString('id-ID')}`;
  };


  const downloadMarketingPdf = () => {
    if (!marketingResult) return;
    exportPdfWithTemplate('marketing');
  };

  const downloadFinancePdf = () => {
    if (!financeResult) return;
    exportPdfWithTemplate('finance');
  };

  const downloadChatbotPdf = () => {
    if (!chatBotMessages || chatBotMessages.length === 0) return;
    exportPdfWithTemplate('chatbot');
  };

  const downloadExportPdf = () => {
    if (!exportResult) return;
    exportPdfWithTemplate('export');
  };

  const downloadAnalyticsPdf = () => {
    if (!analyticsResult) return;
    exportPdfWithTemplate('analytics');
  };

  function renderFormattedText(text: string) {
    if (!text) return null;
    return text.split('\n').map((line, index) => {
      if (line.startsWith('####')) {
        return (
          <h5
            key={index}
            className="text-sm font-bold text-slate-800 mt-4 mb-1 uppercase tracking-[0.2em] font-heading"
          >
            {line.replace('####', '').trim()}
          </h5>
        );
      }
      if (line.startsWith('###')) {
        return (
          <h4
            key={index}
            className="text-base font-bold text-slate-900 mt-5 mb-2 font-heading flex items-center border-l-2 border-slate-900/60 pl-3"
          >
            {line.replace('###', '').trim()}
          </h4>
        );
      }
      if (line.startsWith('##')) {
        return (
          <h3
            key={index}
            className="text-lg font-bold text-slate-950 mt-6 mb-3 font-heading border-b border-slate-200/70 pb-2"
          >
            {line.replace('##', '').trim()}
          </h3>
        );
      }
      if (line.startsWith('#')) {
        return (
          <h2 key={index} className="text-xl font-bold text-slate-950 mt-8 mb-4 font-heading">
            {line.replace('#', '').trim()}
          </h2>
        );
      }

      if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
        const cleanLine = line.replace(/^[-*]\s*/, '');
        return (
          <div key={index} className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400" />
            <span className="flex-1">{renderInlineFormatting(cleanLine)}</span>
          </div>
        );
      }

      if (line.trim() === '') {
        return <div key={index} className="h-3" />;
      }

      return (
        <p key={index} className="text-sm text-slate-600 leading-relaxed my-1.5">
          {renderInlineFormatting(line)}
        </p>
      );
    });
  }

  function renderInlineFormatting(inputText: string) {
    const parts = inputText.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  }

  const PdfList = ({ items, tone = 'light' }: { items: string[]; tone?: 'light' | 'dark' }) => {
    if (!items || items.length === 0) {
      return (
        <p className={tone === 'light' ? 'text-sm text-slate-500' : 'text-sm text-white/80'}>
          Belum ada data.
        </p>
      );
    }
    return (
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li
            key={`${item}-${idx}`}
            className={`flex items-start gap-2 text-sm leading-relaxed ${
              tone === 'light' ? 'text-slate-600' : 'text-white/90'
            }`}
          >
            <span
              className={`mt-2 h-1.5 w-1.5 rounded-full ${
                tone === 'light' ? 'bg-indigo-500/70' : 'bg-white/70'
              }`}
            />
            <span className="flex-1">{item}</span>
          </li>
        ))}
      </ul>
    );
  };

  const PdfKeyValue = ({
    label,
    value,
    tone = 'light'
  }: {
    label: string;
    value: string;
    tone?: 'light' | 'dark';
  }) => (
    <div
      className={`rounded-xl border px-3 py-2 ${
        tone === 'light'
          ? 'border-slate-200/70 bg-slate-50/80'
          : 'border-white/15 bg-white/10'
      }`}
    >
      <div
        className={`text-[10px] font-semibold uppercase tracking-[0.3em] ${
          tone === 'light' ? 'text-slate-500' : 'text-white/70'
        }`}
      >
        {label}
      </div>
      <div className={`mt-1 text-sm font-semibold ${tone === 'light' ? 'text-slate-900' : 'text-white'}`}>
        {value || '-'}
      </div>
    </div>
  );

  const PdfMetric = ({ label, value }: { label: string; value: string }) => (
    <div className="rounded-xl border border-slate-200/70 bg-slate-50/80 px-3 py-2">
      <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">{label}</div>
      <div className="mt-1 text-base font-semibold text-slate-900">{value}</div>
    </div>
  );

  const PdfCard = ({
    title,
    icon: Icon,
    badge,
    tone = 'light',
    fullWidth,
    allowBreak,
    gradientClass,
    children
  }: {
    title: string;
    icon: any;
    badge?: string;
    tone?: 'light' | 'dark' | 'gradient';
    fullWidth?: boolean;
    allowBreak?: boolean;
    gradientClass?: string;
    children: React.ReactNode;
  }) => {
    const baseClass =
      'pdf-card rounded-2xl border px-5 py-4 shadow-[0_20px_45px_-35px_rgba(15,23,42,0.6)]';
    const toneClass =
      tone === 'dark'
        ? 'border-slate-800 bg-slate-950 text-slate-100'
        : tone === 'gradient'
          ? `border-transparent bg-gradient-to-br ${
              gradientClass || pdfGradientByMode[pdfMode ?? 'marketing']
            } text-white`
          : 'border-slate-200/70 bg-white';
    const labelClass = tone === 'light' ? 'text-slate-500' : 'text-white/80';
    const iconWrapClass = tone === 'light' ? 'bg-slate-900 text-white' : 'bg-white/20 text-white';

    return (
      <div
        className={`${baseClass} ${toneClass} ${fullWidth ? 'col-span-2' : ''} ${
          allowBreak ? 'pdf-card-break' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] ${labelClass}`}>
            <span className={`flex h-6 w-6 items-center justify-center rounded-xl ${iconWrapClass}`}>
              <Icon className="h-3.5 w-3.5" />
            </span>
            {title}
          </div>
          {badge ? (
            <span
              className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                tone === 'light' ? 'bg-slate-100 text-slate-600' : 'bg-white/20 text-white/80'
              }`}
            >
              {badge}
            </span>
          ) : null}
        </div>
        <div className="mt-3">{children}</div>
      </div>
    );
  };

  const PdfDocument = () => {
    if (!pdfMode) return null;
    const feature = tabs.find((item) => item.id === pdfMode);
    if (!feature) return null;
    const Icon = feature.icon;
    const pdfDate = new Date().toLocaleDateString('id-ID');
    const transactions = Array.isArray(financeResult?.transactions) ? financeResult.transactions : [];
    const topTransactions = transactions.slice(0, 3).map((item: any, idx: number) => {
      const amount = typeof item.amount === 'number' ? `Rp ${item.amount.toLocaleString('id-ID')}` : '-';
      return `${idx + 1}. ${item.description || '-'} (${item.category || '-'}) - ${amount}`;
    });
    const chatExcerpt = chatBotMessages.slice(-8);
    const chatStats = {
      total: chatBotMessages.length,
      assistant: chatBotMessages.filter((msg) => msg.sender === 'assistant').length,
      customer: chatBotMessages.filter((msg) => msg.sender !== 'assistant').length
    };
    const exportHighlights = extractHighlights(exportResult, 4);
    const analyticsHighlights = extractHighlights(analyticsResult, 4);

    return (
      <div ref={pdfRef} className="pdf-root">
        <div className="pdf-page space-y-6">
          <div className="relative overflow-hidden rounded-[28px] border border-slate-200/70 bg-white/90 px-6 py-6 shadow-[0_25px_70px_-45px_rgba(15,23,42,0.7)]">
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(59,130,246,0.18),rgba(139,92,246,0.2),rgba(255,255,255,0.7))]" />
            <div className="relative flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-lg">
                <Icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <div className="text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500">
                  BantuAI PDF Export
                </div>
                <h1 className="mt-2 text-2xl font-semibold text-slate-950">{feature.name}</h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                    Generated {pdfDate}
                  </span>
                  <span className="rounded-full border border-slate-200/70 bg-slate-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    AI Workspace
                  </span>
                  <span className="rounded-full border border-indigo-200/70 bg-indigo-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-600">
                    Premium Report
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pdf-divider" />

          {pdfMode === 'marketing' && (
            <div className="grid grid-cols-2 gap-5">
              <PdfCard title="Input Produk" icon={Wand2} badge="Input" fullWidth>
                <div className="grid grid-cols-2 gap-3">
                  <PdfKeyValue label="Produk" value={mName} />
                  <PdfKeyValue label="Kategori" value={mCategory} />
                  <PdfKeyValue label="Channel" value={mChannel} />
                  <PdfKeyValue label="Tone" value={mTone} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{mDesc}</p>
              </PdfCard>

              <PdfCard title="Output AI" icon={Sparkles} badge="Output" fullWidth allowBreak>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Headline Utama</div>
                    <p className="mt-2 text-base font-semibold text-slate-900">{headlinePrimary || '-'}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Caption Utama</div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{captionText || '-'}</p>
                  </div>
                </div>
              </PdfCard>

              <PdfCard title="Insight" icon={TrendingUp} badge="Insight">
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Hook Marketing</div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{hookText || '-'}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Ide Visual</div>
                    <PdfList items={visualItems} />
                  </div>
                </div>
              </PdfCard>

              <PdfCard
                title="CTA"
                icon={Send}
                badge="Highlight"
                tone="gradient"
                gradientClass={pdfGradientByMode.marketing}
              >
                <p className="text-sm leading-relaxed text-white/90">
                  Pilih CTA terbaik dan uji respon audiens untuk kampanye berikutnya.
                </p>
                <div className="mt-3">
                  <PdfList items={ctaItems} tone="dark" />
                </div>
                <div className="mt-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                  Ready to Launch
                </div>
              </PdfCard>

              <PdfCard title="Analytics & Recommendation" icon={BarChart3} badge="Signals" fullWidth>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Hashtag Prioritas</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {hashtagItems.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-indigo-200/70 bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-indigo-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Tone & Brand Voice</div>
                    <PdfList items={toneItems} />
                  </div>
                </div>
              </PdfCard>
            </div>
          )}

          {pdfMode === 'finance' && (
            <div className="grid grid-cols-2 gap-5">
              <PdfCard title="Output AI" icon={Sparkles} badge="Output" fullWidth>
                <div className="grid grid-cols-3 gap-3">
                  <PdfMetric label="Pemasukan" value={formatCurrency(financeResult?.summary?.totalIncome)} />
                  <PdfMetric label="Pengeluaran" value={formatCurrency(financeResult?.summary?.totalOutcome)} />
                  <PdfMetric label="Laba Bersih" value={formatCurrency(financeResult?.summary?.netProfit)} />
                </div>
                <div className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                  {financeGeneratedAt ? `Dihitung ${financeGeneratedAt.toLocaleString('id-ID')}` : 'Dihitung: -'}
                </div>
              </PdfCard>

              <PdfCard title="Insight" icon={TrendingUp} badge="Insight">
                <p className="text-sm leading-relaxed text-slate-600">{financeResult?.summary?.overview || '-'}</p>
              </PdfCard>

              <PdfCard
                title="CTA"
                icon={Send}
                badge="Highlight"
                tone="gradient"
                gradientClass={pdfGradientByMode.finance}
              >
                <p className="text-sm leading-relaxed text-white/90">
                  Prioritaskan pengeluaran penting dan siapkan alokasi kas mingguan.
                </p>
                <div className="mt-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                  Action Ready
                </div>
              </PdfCard>

              <PdfCard title="Analytics & Recommendation" icon={BarChart3} badge="Top Transactions" fullWidth>
                {transactions.length === 0 ? (
                  <p className="text-sm text-slate-500">Belum ada transaksi terklasifikasi.</p>
                ) : (
                  <PdfList items={topTransactions} />
                )}
              </PdfCard>
            </div>
          )}

          {pdfMode === 'chatbot' && (
            <div className="grid grid-cols-2 gap-5">
              <PdfCard title="Insight" icon={ShieldCheck} badge="Profil" fullWidth>
                <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-wrap">{storeInfo}</p>
              </PdfCard>

              <PdfCard title="Output AI" icon={MessageSquare} badge="Transcript" fullWidth allowBreak>
                <div className="space-y-2">
                  {chatExcerpt.map((msg, idx) => (
                    <div
                      key={`${msg.sender}-${idx}`}
                      className={`rounded-xl px-3 py-2 text-sm leading-relaxed ${
                        msg.sender === 'assistant'
                          ? 'ml-8 bg-slate-900 text-white'
                          : 'mr-8 bg-slate-100 text-slate-700'
                      }`}
                    >
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                        {msg.sender === 'assistant' ? 'Asisten' : 'Pelanggan'}
                      </div>
                      <div className="mt-1">{msg.text}</div>
                    </div>
                  ))}
                </div>
              </PdfCard>

              <PdfCard
                title="CTA"
                icon={Send}
                badge="Highlight"
                tone="gradient"
                gradientClass={pdfGradientByMode.chatbot}
              >
                <p className="text-sm leading-relaxed text-white/90">
                  Gunakan template balasan untuk merespons pelanggan lebih cepat dan konsisten.
                </p>
                <div className="mt-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                  Reply Ready
                </div>
              </PdfCard>

              <PdfCard title="Analytics & Recommendation" icon={BarChart3} badge="Engagement" fullWidth>
                <div className="grid grid-cols-3 gap-3">
                  <PdfMetric label="Total Pesan" value={chatStats.total.toString()} />
                  <PdfMetric label="Asisten" value={chatStats.assistant.toString()} />
                  <PdfMetric label="Pelanggan" value={chatStats.customer.toString()} />
                </div>
              </PdfCard>
            </div>
          )}

          {pdfMode === 'export' && (
            <div className="grid grid-cols-2 gap-5">
              <PdfCard title="Input Ekspor" icon={Globe} badge="Input" fullWidth allowBreak>
                <div className="grid grid-cols-2 gap-3">
                  <PdfKeyValue label="Negara Tujuan" value={eTarget} />
                  <PdfKeyValue label="Kategori" value="Produk UMKM" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{eDesc}</p>
              </PdfCard>

              <PdfCard title="Output AI" icon={Sparkles} badge="Output" fullWidth allowBreak>
                <div className="space-y-2">{renderFormattedText(exportResult)}</div>
              </PdfCard>

              <PdfCard title="Insight" icon={TrendingUp} badge="Insight">
                <PdfList items={exportHighlights} />
              </PdfCard>

              <PdfCard
                title="CTA"
                icon={Send}
                badge="Highlight"
                tone="gradient"
                gradientClass={pdfGradientByMode.export}
              >
                <p className="text-sm leading-relaxed text-white/90">
                  Siapkan dokumen ekspor dan cek compliance pasar {eTarget}.
                </p>
                <div className="mt-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                  Export Ready
                </div>
              </PdfCard>

              <PdfCard title="Analytics & Recommendation" icon={BarChart3} badge="Market" fullWidth>
                <PdfList items={exportHighlights.length ? exportHighlights : ['Audit positioning global dan value proposition.']} />
              </PdfCard>
            </div>
          )}

          {pdfMode === 'analytics' && (
            <div className="grid grid-cols-2 gap-5">
              <PdfCard title="Input Analitik" icon={BarChart3} badge="Input" fullWidth allowBreak>
                <div className="grid grid-cols-2 gap-3">
                  <PdfKeyValue label="Kategori" value={aCategory} />
                  <PdfKeyValue label="Periode" value="7 Hari" />
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">{aBaseline}</p>
              </PdfCard>

              <PdfCard title="Output AI" icon={Sparkles} badge="Output" fullWidth allowBreak>
                <div className="space-y-2">{renderFormattedText(analyticsResult)}</div>
              </PdfCard>

              <PdfCard title="Insight" icon={TrendingUp} badge="Insight">
                <PdfList items={analyticsHighlights} />
              </PdfCard>

              <PdfCard
                title="CTA"
                icon={Send}
                badge="Highlight"
                tone="gradient"
                gradientClass={pdfGradientByMode.analytics}
              >
                <p className="text-sm leading-relaxed text-white/90">
                  Prioritaskan stok produk terlaris dan siapkan promo di hari puncak.
                </p>
                <div className="mt-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                  Forecast Ready
                </div>
              </PdfCard>

              <PdfCard title="Analytics & Recommendation" icon={BarChart3} badge="Signals" fullWidth>
                <PdfList
                  items={analyticsHighlights.length ? analyticsHighlights : ['Review tren penjualan mingguan untuk prediksi stok.']}
                />
              </PdfCard>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {(pdfMode || isExportingPdf) && (
        <div
          style={{ position: 'absolute', left: -12000, top: 0, width: 794 }}
          aria-hidden
        >
          <PdfDocument />
        </div>
      )}

      <section id="workbench" className="relative overflow-hidden bg-slate-50 py-24">
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-80 w-80 rounded-full bg-indigo-300/30 blur-3xl animate-[float-slow_18s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute -bottom-48 left-[-15%] h-96 w-96 rounded-full bg-sky-200/40 blur-3xl animate-[float-slower_22s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-500/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
            </span>
            AI Workspace
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 font-heading sm:text-4xl">
            Studio AI untuk UMKM Modern
          </h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Jalankan workflow AI dari input hingga output terstruktur. Dirancang seperti SaaS premium untuk produktivitas tim bisnis.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_35px_90px_-70px_rgba(15,23,42,0.8)] backdrop-blur-xl"
        >
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.75),rgba(248,250,252,0.35))]" />
          <div className="relative">
            <div className="flex items-center gap-3 overflow-x-auto border-b border-slate-200/70 px-4 py-4 scrollbar-modern">
              {tabs.map((tab, idx) => {
                const Icon = tab.icon;
                const isActive = activeTabIdx === idx;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => {
                      setActiveTabIdx(idx);
                      setError(null);
                    }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group flex min-w-[220px] items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-all ${
                      isActive
                        ? 'border-slate-900/10 bg-slate-900 text-white shadow-lg shadow-slate-900/20'
                        : 'border-slate-200/80 bg-white/80 text-slate-600 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full ${
                        isActive ? 'bg-white/15 text-white' : `${tab.bgColor} ${tab.color}`
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col">
                      <span className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-slate-900'}`}>
                        {tab.name}
                      </span>
                      <span className={`hidden text-[10px] sm:block ${isActive ? 'text-white/70' : 'text-slate-400'}`}>
                        {tab.description}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 border-r border-slate-200/70 bg-white/50 p-6 md:p-8">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500">
                        <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                        AI Workflow
                      </span>
                      <h3 className="mt-4 text-lg font-semibold text-slate-900 font-heading">
                        Input Data untuk {activeTab.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 leading-relaxed">{activeTab.description}</p>
                    </div>
                    <div className="hidden md:flex flex-col items-end gap-1 text-right">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Realtime Preview</span>
                      <span className="text-xs font-semibold text-slate-700">BantuAI Studio</span>
                    </div>
                  </div>

                  {activeTab.id === "marketing" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Contoh Cepat</span>
                        <button
                          onClick={() => fillSampleMarketing(1)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Mukena Satin
                        </button>
                        <button
                          onClick={() => fillSampleMarketing(2)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Es Kopi Senja
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-mName" className={labelBase}>Nama Produk</label>
                          <input
                            aria-labelledby="lbl-mName"
                            type="text"
                            value={mName}
                            onChange={(e) => setMName(e.target.value)}
                            className={fieldBase}
                            placeholder="Misal: Sambal Cumi Asin Judes"
                          />
                        </div>
                        <p className={helperBase}>Gunakan nama brand dan varian produk paling spesifik.</p>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-mCat" className={labelBase}>Kategori</label>
                          <input
                            aria-labelledby="lbl-mCat"
                            type="text"
                            value={mCategory}
                            onChange={(e) => setMCategory(e.target.value)}
                            className={fieldBase}
                            placeholder="Misal: Kuliner / Kerajinan"
                          />
                        </div>
                        <p className={helperBase}>Kategori membantu AI menentukan positioning konten.</p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <div className="relative">
                            <label id="lbl-mChan" className={labelBase}>Media</label>
                            <ModernSelect
                              ariaLabelledBy="lbl-mChan"
                              value={mChannel}
                              onChange={setMChannel}
                              options={[
                                'Instagram Feed',
                                'WhatsApp Bisnis',
                                'TikTok Deskripsi',
                                'Facebook Ads',
                                'Marketplace (Tokopedia/Shopee)',
                                'Website / Blog',
                                'Email Newsletter'
                              ]}
                            />
                          </div>
                          <p className={helperBase}>Kanal menentukan struktur copywriting.</p>
                        </div>
                        <div className="space-y-2">
                          <div className="relative">
                            <label id="lbl-mTone" className={labelBase}>Gaya Bahasa</label>
                            <ModernSelect
                              ariaLabelledBy="lbl-mTone"
                              value={mTone}
                              onChange={setMTone}
                              options={[
                                'Santai, Akrab, & Menggiurkan',
                                'Lucu, Relatable, Trendi Anak Muda',
                                'Sopan, Formal, & Terpercaya',
                                'Persuasif, Mendesak (Beli Sekarang)'
                              ]}
                            />
                          </div>
                          <p className={helperBase}>Selaraskan tone dengan target audiens.</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-mDesc" className={labelBase}>Keterangan Produk</label>
                          <textarea
                            aria-labelledby="lbl-mDesc"
                            rows={4}
                            value={mDesc}
                            onChange={(e) => setMDesc(e.target.value)}
                            className={`${textAreaBase} min-h-[130px]`}
                            placeholder="Tuliskan keunggulan, harga, atau ukuran produk agar AI menghasilkan teks yang lengkap..."
                          />
                        </div>
                        <p className={helperBase}>Sebutkan manfaat, bahan, dan keunikan produk.</p>
                      </div>
                    </div>
                  )}

                  {activeTab.id === "finance" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Contoh Cepat</span>
                        <button
                          onClick={() => fillSampleFinance(1)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Jualan Martabak
                        </button>
                        <button
                          onClick={() => fillSampleFinance(2)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Omset Hijab
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-fText" className={labelBase}>Catatan Transaksi</label>
                          <textarea
                            aria-labelledby="lbl-fText"
                            rows={8}
                            value={fText}
                            onChange={(e) => setFText(e.target.value)}
                            className={`${textAreaBase} min-h-[180px]`}
                            placeholder="Tuliskan transaksi harian secara bebas; AI akan merapikan dan merangkum."
                          />
                        </div>
                        <p className={helperBase}>Tulis ringkas, AI akan mengelompokkan pemasukan dan pengeluaran.</p>
                      </div>

                      <div className="rounded-2xl border border-emerald-100/70 bg-emerald-50/60 p-4">
                        <div className="flex items-start gap-2">
                          <ShieldCheck className="h-4 w-4 text-emerald-600 mt-0.5" />
                          <p className="text-[11px] text-emerald-900 leading-relaxed">
                            AI memetakan teks bebas menjadi entitas akuntansi formal untuk mengurangi kesalahan pencatatan harian.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab.id === "chatbot" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Profil Usaha</span>
                        <button
                          onClick={() => fillSampleChatbot(1)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Buket Bunga Florist
                        </button>
                        <button
                          onClick={() => fillSampleChatbot(2)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Seblak Jogja
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-sInfo" className={labelBase}>Basis Pengetahuan Usaha</label>
                          <textarea
                            aria-labelledby="lbl-sInfo"
                            rows={10}
                            value={storeInfo}
                            onChange={(e) => setStoreInfo(e.target.value)}
                            className={`${textAreaBase} min-h-[220px]`}
                            placeholder="Tuliskan jam operasional, produk, harga, dan kebijakan layanan agar bot menjawab dengan akurat."
                          />
                        </div>
                        <p className={helperBase}>Gunakan format ringkas: produk, harga, jam buka, cara order.</p>
                      </div>
                    </div>
                  )}

                  {activeTab.id === "export" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Contoh Cepat</span>
                        <button
                          onClick={() => fillSampleExport(1)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Tempe Sagu Crisps
                        </button>
                        <button
                          onClick={() => fillSampleExport(2)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Sabun VCO Herbal
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-eTarget" className={labelBase}>Negara Tujuan Ekspor</label>
                          <ModernSelect
                            ariaLabelledBy="lbl-eTarget"
                            value={eTarget}
                            onChange={setETarget}
                            options={[
                              'Jepang',
                              'Korea Selatan',
                              'Amerika Serikat',
                              'Jerman (Uni Eropa)',
                              'Arab Saudi (Timur Tengah)'
                            ]}
                          />
                        </div>
                        <p className={helperBase}>AI menyesuaikan copy untuk kultur pasar tujuan.</p>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-eDesc" className={labelBase}>Detail Produk & Nilai Lokal</label>
                          <textarea
                            aria-labelledby="lbl-eDesc"
                            rows={7}
                            value={eDesc}
                            onChange={(e) => setEDesc(e.target.value)}
                            className={`${textAreaBase} min-h-[160px]`}
                            placeholder="Tuliskan keunggulan, asal-usul, sertifikasi, dan keunikan produk."
                          />
                        </div>
                        <p className={helperBase}>Sertakan bahan utama dan sertifikasi bila ada.</p>
                      </div>
                    </div>
                  )}

                  {activeTab.id === "analytics" && (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Profil Usaha</span>
                        <button
                          onClick={() => fillSampleAnalytics(1)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Toko Kelontong
                        </button>
                        <button
                          onClick={() => fillSampleAnalytics(2)}
                          className="rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                        >
                          Usaha Cuci Motor
                        </button>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-aCat" className={labelBase}>Kategori Usaha</label>
                          <input
                            aria-labelledby="lbl-aCat"
                            type="text"
                            value={aCategory}
                            onChange={(e) => setACategory(e.target.value)}
                            className={fieldBase}
                            placeholder="Misal: Kedai Kopi Susu / Warung Mie"
                          />
                        </div>
                        <p className={helperBase}>Semakin spesifik, semakin akurat prediksi.</p>
                      </div>

                      <div className="space-y-2">
                        <div className="relative">
                          <label id="lbl-aBase" className={labelBase}>Data Penjualan Mingguan</label>
                          <textarea
                            aria-labelledby="lbl-aBase"
                            rows={7}
                            value={aBaseline}
                            onChange={(e) => setABaseline(e.target.value)}
                            className={`${textAreaBase} min-h-[170px]`}
                            placeholder="Senin: 100 ribu..."
                          />
                        </div>
                        <p className={helperBase}>Tuliskan omzet per hari untuk pola mingguan.</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 border-t border-slate-200/70 pt-6">
                  {activeTab.id !== "chatbot" ? (
                    <div className="sticky bottom-4 lg:static">
                      <div className="rounded-2xl border border-white/70 bg-white/80 p-2 shadow-[0_20px_40px_-25px_rgba(15,23,42,0.2)] backdrop-blur">
                        <button
                          onClick={handleAIAction}
                          disabled={loading}
                          className={`group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r ${
                            loading ? 'from-slate-400 via-slate-500 to-slate-600' : activeCta.gradient
                          } px-5 py-4 text-left text-white shadow-[0_25px_60px_-35px_rgba(15,23,42,0.65)] transition hover:-translate-y-0.5 hover:shadow-[0_30px_70px_-40px_rgba(15,23,42,0.7)] disabled:cursor-not-allowed`}
                        >
                          <span className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                          <span className="relative flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15">
                              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Wand2 className="h-5 w-5" />}
                            </span>
                            <span>
                              <span className="block text-sm font-semibold">
                                {loading ? "Memproses dengan AI" : activeCta.label}
                              </span>
                              <span className="block text-[11px] text-white/70">
                                {loading ? "Mohon tunggu sebentar" : activeCta.helper}
                              </span>
                            </span>
                          </span>
                          <span className="relative hidden text-xs font-semibold text-white/70 sm:block">Enter</span>
                          <span className="absolute right-6 top-4 h-2 w-2 rounded-full bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.7)] animate-pulse" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-blue-100/70 bg-blue-50/60 p-4">
                      <div className="flex items-start gap-2">
                        <ShieldCheck className="h-4 w-4 text-blue-600 mt-0.5" />
                        <p className="text-[11px] text-blue-900 leading-relaxed">
                          <strong>Latihan balas pesan.</strong> Isi profil usaha di atas, lalu latih respons di panel kanan. Tampilan menyerupai WhatsApp untuk latihan, bukan chatbot atau integrasi WhatsApp.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 bg-gradient-to-br from-white/70 via-slate-50/70 to-white/50 p-6 md:p-8">
                <div className="flex h-full flex-col gap-6">
                  {activeTab.id === "marketing" && (
                    <div className="flex h-full flex-col gap-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
                            <Sparkles className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">AI Output</p>
                            <h4 className="text-base font-semibold text-slate-900">Konten Pemasaran Premium</h4>
                          </div>
                        </div>
                        <span className="hidden items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:inline-flex">
                          AI Generated
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.6)] h-[520px] sm:h-[560px] lg:h-[620px]">
                        <div className="flex h-full flex-col overflow-hidden">
                          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200/60 bg-white/90 px-5 py-3 backdrop-blur">
                            <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                              <Sparkles className="h-4 w-4 text-indigo-500" />
                              AI Response
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => copyToClipboard(marketingResult)}
                                disabled={!marketingResult}
                                className="flex items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                {copied ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" />
                                    <span>Tersalin</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" />
                                    <span>Salin Teks</span>
                                  </>
                                )}
                              </button>
                              <button
                                onClick={downloadMarketingPdf}
                                disabled={!marketingResult}
                                className="flex items-center gap-1.5 rounded-full border border-indigo-200/70 bg-indigo-50 px-3 py-1 text-[11px] font-semibold text-indigo-700 transition hover:border-indigo-300 hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <Download className="h-3.5 w-3.5" />
                                <span>PDF</span>
                              </button>
                            </div>
                          </div>

                          <div className="flex-1 overflow-y-auto scrollbar-modern px-6 py-5">
                            {error && (
                              <div className="mb-4 rounded-2xl border border-rose-200/70 bg-rose-50/80 p-4 text-xs text-rose-700">
                                <div className="flex items-start gap-2">
                                  <AlertTriangle className="h-4 w-4 shrink-0" />
                                  <span>{error}</span>
                                </div>
                              </div>
                            )}

                            {marketingResult ? (
                              <motion.div
                                key={marketingResult}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4 }}
                                className="space-y-6"
                              >
                                {hasStructuredMarketing ? (
                                  <>
                                    <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-5">
                                      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Headline Utama</p>
                                      <h3 className="mt-2 text-2xl font-semibold text-slate-900">
                                        {headlinePrimary || "Headline utama belum tersedia"}
                                      </h3>
                                      {headlineVariants.length > 0 && (
                                        <div className="mt-3 space-y-1">
                                          {headlineVariants.map((headline, idx) => (
                                            <div key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400" />
                                              <span>{headline}</span>
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                    </div>

                                    <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-5">
                                      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Caption Utama</p>
                                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                                        {captionText || "Caption utama akan tampil di sini."}
                                      </p>
                                    </div>

                                    <div className="rounded-2xl border border-indigo-200/70 bg-indigo-50/70 p-5">
                                      <p className="text-[11px] uppercase tracking-[0.2em] text-indigo-500">Hook Marketing</p>
                                      <p className="mt-2 text-sm font-semibold text-indigo-900">
                                        {hookText || "Hook marketing akan tampil di sini."}
                                      </p>
                                    </div>

                                    <div className="rounded-2xl border border-slate-900/10 bg-gradient-to-r from-slate-900 via-indigo-700 to-slate-900 p-5 text-white">
                                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/70">CTA</p>
                                      <div className="mt-3 space-y-2">
                                        {ctaItems.map((cta, idx) => (
                                          <div key={idx} className="flex items-start gap-2 text-sm font-semibold">
                                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-white" />
                                            <span>{cta}</span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-5">
                                      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Hashtag</p>
                                      <div className="mt-3 flex flex-wrap gap-2">
                                        {hashtagItems.map((tag, idx) => (
                                          <span
                                            key={idx}
                                            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-600"
                                          >
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-5">
                                      <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Ide Visual</p>
                                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                        {visualItems.map((idea, idx) => (
                                          <div
                                            key={idx}
                                            className="flex items-start gap-2 rounded-xl border border-slate-200/70 bg-white p-3 shadow-sm"
                                          >
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5" />
                                            <span className="text-xs text-slate-600 leading-relaxed">{idea}</span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Tone Brand</span>
                                      {toneItems.map((tone, idx) => (
                                        <span
                                          key={idx}
                                          className="rounded-full border border-slate-200/70 bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white"
                                        >
                                          {tone}
                                        </span>
                                      ))}
                                    </div>
                                  </>
                                ) : (
                                  <div className="space-y-2">{renderFormattedText(marketingResult)}</div>
                                )}
                              </motion.div>
                            ) : !loading ? (
                              <div className="flex h-full flex-col items-center justify-center text-center py-16 text-slate-400">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50 text-slate-400">
                                  <Sparkles className="h-6 w-6" />
                                </div>
                                <span className="text-xs font-semibold text-slate-600">Belum Ada Output</span>
                                <span className="mt-1 text-[11px] text-slate-400 max-w-sm">
                                  Informasi produk akan diolah menjadi headline, caption, CTA, hashtag, dan ide visual yang siap pakai.
                                </span>
                              </div>
                            ) : (
                              <div className="space-y-4 animate-pulse">
                                <div className="h-5 w-2/3 rounded-full bg-slate-100" />
                                <div className="h-24 rounded-2xl bg-slate-100" />
                                <div className="h-20 rounded-2xl bg-slate-100" />
                                <div className="h-16 rounded-2xl bg-slate-100" />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab.id === "finance" && (
                    <div className="flex h-full flex-col gap-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                            <Wallet className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">AI Output</p>
                            <h4 className="text-base font-semibold text-slate-900">Ringkasan Keuangan AI</h4>
                            {financeGeneratedAt && (
                              <p className="text-[10px] text-slate-500">
                                Dihitung: {financeGeneratedAt.toLocaleString('id-ID')}
                              </p>
                            )}
                          </div>
                        </div>
                        {financeResult && (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={downloadFinancePdf}
                              className="flex items-center gap-1.5 rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 transition hover:border-emerald-300 hover:bg-emerald-100"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>PDF</span>
                            </button>
                            <span className="rounded-full border border-emerald-100/70 bg-emerald-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                              Format Akuntansi
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.6)]">
                        <div className="h-full overflow-y-auto scrollbar-modern p-6">
                          {error && (
                            <div className="mb-4 rounded-2xl border border-rose-200/70 bg-rose-50/80 p-4 text-xs text-rose-700">
                              <div className="flex items-start gap-2">
                                <AlertTriangle className="h-4 w-4 shrink-0" />
                                <span>{error}</span>
                              </div>
                            </div>
                          )}

                          {financeResult ? (
                            <div className="space-y-5">
                              <div className="grid gap-3 sm:grid-cols-3">
                                <div className="rounded-2xl border border-emerald-100/70 bg-emerald-50/70 p-4">
                                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
                                    Total Pemasukan
                                  </span>
                                  <span className="mt-2 block text-base font-bold text-emerald-700 font-mono">
                                    Rp {financeResult.summary?.totalIncome?.toLocaleString('id-ID')}
                                  </span>
                                </div>
                                <div className="rounded-2xl border border-rose-100/70 bg-rose-50/70 p-4">
                                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-700">
                                    Total Pengeluaran
                                  </span>
                                  <span className="mt-2 block text-base font-bold text-rose-700 font-mono">
                                    Rp {financeResult.summary?.totalOutcome?.toLocaleString('id-ID')}
                                  </span>
                                </div>
                                <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4">
                                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                                    Laba Bersih
                                  </span>
                                  <span
                                    className={`mt-2 block text-base font-bold font-mono ${
                                      financeResult.summary?.netProfit >= 0 ? 'text-indigo-600' : 'text-rose-600'
                                    }`}
                                  >
                                    Rp {financeResult.summary?.netProfit?.toLocaleString('id-ID')}
                                  </span>
                                </div>
                              </div>

                              <div className="rounded-2xl border border-indigo-100/70 bg-indigo-50/60 p-4">
                                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-700">
                                  Analisis Singkat AI
                                </span>
                                <p className="mt-2 text-xs text-slate-700 leading-relaxed">
                                  {financeResult.summary?.overview}
                                </p>
                              </div>

                              <div className="space-y-2">
                                <span className="text-xs font-semibold text-slate-800">Uraian Transaksi</span>
                                <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white">
                                  <table className="w-full text-xs">
                                    <thead className="bg-slate-50 border-b border-slate-200/70">
                                      <tr>
                                        <th className="px-4 py-3 text-left text-slate-500 font-semibold">Waktu</th>
                                        <th className="px-4 py-3 text-left text-slate-500 font-semibold">Uraian</th>
                                        <th className="px-4 py-3 text-left text-slate-500 font-semibold">Jenis</th>
                                        <th className="px-4 py-3 text-right text-slate-500 font-semibold">Kategori</th>
                                        <th className="px-4 py-3 text-right text-slate-500 font-semibold">Jumlah</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {financeResult.transactions?.map((item: any, idx: number) => (
                                        <tr key={idx} className="border-b border-slate-100/70 hover:bg-slate-50/60">
                                          <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{item.date}</td>
                                          <td className="px-4 py-3 text-slate-800 font-semibold">{item.description}</td>
                                          <td className="px-4 py-3">
                                            <span
                                              className={`rounded-full px-2.5 py-0.5 text-[9px] font-semibold ${
                                                item.type === 'pemasukan'
                                                  ? 'bg-emerald-50 text-emerald-700'
                                                  : 'bg-rose-50 text-rose-700'
                                              }`}
                                            >
                                              {item.type}
                                            </span>
                                          </td>
                                          <td className="px-4 py-3 text-right text-slate-500 italic whitespace-nowrap">
                                            {item.category}
                                          </td>
                                          <td className="px-4 py-3 text-right font-bold font-mono text-slate-800 whitespace-nowrap">
                                            Rp {item.amount?.toLocaleString('id-ID')}
                                          </td>
                                        </tr>
                                      ))}
                                      {(!financeResult.transactions || financeResult.transactions.length === 0) && (
                                        <tr>
                                          <td colSpan={5} className="py-6 text-center text-slate-400">
                                            Tidak ada item transaksi terklasifikasi
                                          </td>
                                        </tr>
                                      )}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            </div>
                          ) : !loading ? (
                            <div className="flex h-full flex-col items-center justify-center text-center py-16 text-slate-400">
                              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50 text-slate-400">
                                <Wallet className="h-6 w-6" />
                              </div>
                              <span className="text-xs font-semibold text-slate-600">Belum Ada Ringkasan Keuangan</span>
                              <span className="mt-1 text-[11px] text-slate-400 max-w-sm">
                                Tuliskan transaksi harian. AI merangkum pemasukan, pengeluaran, dan laba bersih.
                              </span>
                            </div>
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center py-16 text-slate-400">
                              <Loader2 className="h-8 w-8 animate-spin text-emerald-600 mb-2" />
                              <span className="text-xs font-semibold text-slate-600">AI sedang merangkum keuangan...</span>
                              <span className="mt-1 text-[10px] text-slate-400 italic animate-pulse">
                                Mengelompokkan transaksi dan menghitung laba bersih
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab.id === "chatbot" && (
                    <div className="flex h-full flex-col gap-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600">
                            <MessageSquare className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">AI Output</p>
                            <h4 className="text-base font-semibold text-slate-900">Latihan Balas Pesan Pelanggan</h4>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {chatBotMessages.length > 0 && (
                            <button
                              onClick={downloadChatbotPdf}
                              className="flex items-center gap-1.5 rounded-full border border-blue-200/70 bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>PDF</span>
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setChatBotMessages([
                                { sender: "assistant", text: "Halo! Ada yang bisa kami bantu terkait pesanan di toko?" }
                              ]);
                            }}
                            className="flex items-center gap-1.5 rounded-full border border-blue-200/70 bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            <span>Reset</span>
                          </button>
                        </div>
                      </div>

                      <div className="flex-1 overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.6)]">
                        <div className="flex h-full flex-col overflow-hidden">
                          <div className="bg-[#075e54] text-white px-4 py-3 flex items-center justify-between shadow-md">
                            <div className="flex items-center gap-3 text-left">
                              <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center font-bold text-xs text-slate-800 shrink-0">
                                UMKM
                              </div>
                              <div>
                                <span className="block text-xs font-bold truncate max-w-[180px]">BantuAI Shop Assist</span>
                                <span className="block text-[9px] text-[#25d366] font-semibold">● Online</span>
                              </div>
                            </div>
                            <span className="text-[10px] bg-white/10 text-white rounded-full px-2.5 py-0.5 font-bold uppercase tracking-widest">MODE LATIHAN</span>
                          </div>

                          <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col select-text bg-[#efeae2] scrollbar-modern">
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
                                  <span className="block text-[8px] text-slate-400 text-right mt-1">
                                    2026-05-21
                                  </span>
                                </div>
                              );
                            })}

                            {botTyping && (
                              <div className="bg-white text-slate-800 self-start rounded-lg rounded-tl-none p-3 shadow-sm text-xs flex items-center gap-1.5 leading-none">
                                <span className="text-[10px] text-slate-400 italic font-medium">Asisten sedang membalas...</span>
                                <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
                              </div>
                            )}
                          </div>

                          <form onSubmit={handleSendChat} className="bg-slate-50 border-t border-slate-200 p-2.5 flex items-center gap-2">
                            <input
                              type="text"
                              value={newChatMsg}
                              onChange={(e) => setNewChatMsg(e.target.value)}
                              placeholder="Tulis pesan pelanggan (latihan): 'Bisa pesan paket isi 6?'"
                              className="flex-1 bg-white border border-slate-200 rounded-full px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#075e54] text-slate-800"
                            />
                            <button
                              type="submit"
                              aria-label="Kirim ke asisten virtual"
                              className="p-2.5 bg-[#128c7e] text-white rounded-full hover:bg-[#075e54] shadow-sm"
                            >
                              <Send className="h-3.5 w-3.5" />
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab.id === "export" && (
                    <div className="flex h-full flex-col gap-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600">
                            <Globe className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">AI Output</p>
                            <h4 className="text-base font-semibold text-slate-900">Strategi Ekspor untuk {eTarget}</h4>
                          </div>
                        </div>
                        {exportResult && (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => copyToClipboard(exportResult)}
                              className="flex items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>Salin</span>
                                </>
                              )}
                            </button>
                            <button
                              onClick={downloadExportPdf}
                              className="flex items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>PDF</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.6)]">
                        <div className="h-full overflow-y-auto scrollbar-modern p-6">
                          {error && (
                            <div className="mb-4 rounded-2xl border border-rose-200/70 bg-rose-50/80 p-4 text-xs text-rose-700">
                              <div className="flex items-start gap-2">
                                <AlertTriangle className="h-4 w-4 shrink-0" />
                                <span>{error}</span>
                              </div>
                            </div>
                          )}

                          {exportResult ? (
                            <div className="space-y-2 select-text">{renderFormattedText(exportResult)}</div>
                          ) : !loading ? (
                            <div className="flex h-full flex-col items-center justify-center text-center py-16 text-slate-400">
                              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50 text-slate-400">
                                <Globe className="h-6 w-6" />
                              </div>
                              <span className="text-xs font-semibold text-slate-600">Belum Ada Output Ekspor</span>
                              <span className="mt-1 text-[11px] text-slate-400 max-w-sm">
                                Masukkan deskripsi produk dan target negara. AI menyusun positioning, terjemahan, dan kebutuhan dokumen.
                              </span>
                            </div>
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center py-16 text-slate-400">
                              <Loader2 className="h-8 w-8 animate-spin text-purple-600 mb-2" />
                              <span className="text-xs font-semibold text-slate-600">AI sedang menyiapkan strategi ekspor...</span>
                              <span className="mt-1 text-[10px] text-slate-400 italic animate-pulse">
                                Merangkum kebutuhan pasar dan menyusun materi ekspor
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab.id === "analytics" && (
                    <div className="flex h-full flex-col gap-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600">
                            <BarChart3 className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">AI Output</p>
                            <h4 className="text-base font-semibold text-slate-900">Analitik & Proyeksi</h4>
                          </div>
                        </div>
                        {analyticsResult && (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => copyToClipboard(analyticsResult)}
                              className="flex items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                            >
                              {copied ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>Salin</span>
                                </>
                              )}
                            </button>
                            <button
                              onClick={downloadAnalyticsPdf}
                              className="flex items-center gap-1.5 rounded-full border border-slate-200/70 bg-white/80 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span>PDF</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 shadow-[0_20px_60px_-45px_rgba(15,23,42,0.6)]">
                        <div className="h-full overflow-y-auto scrollbar-modern p-6">
                          {error && (
                            <div className="mb-4 rounded-2xl border border-rose-200/70 bg-rose-50/80 p-4 text-xs text-rose-700">
                              <div className="flex items-start gap-2">
                                <AlertTriangle className="h-4 w-4 shrink-0" />
                                <span>{error}</span>
                              </div>
                            </div>
                          )}

                          {analyticsResult ? (
                            <div className="space-y-2 select-text">
                              <div className="rounded-2xl border border-amber-100/70 bg-amber-50/60 p-4 flex gap-2">
                                <TrendingUp className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                                <p className="text-[11px] text-amber-900 leading-relaxed font-semibold">
                                  Prediksi diaktifkan untuk membantu perencanaan stok dan jadwal operasional. Rekomendasi, bukan alert otomatis.
                                </p>
                              </div>
                              {renderFormattedText(analyticsResult)}
                            </div>
                          ) : !loading ? (
                            <div className="flex h-full flex-col items-center justify-center text-center py-16 text-slate-400">
                              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50 text-slate-400">
                                <BarChart3 className="h-6 w-6" />
                              </div>
                              <span className="text-xs font-semibold text-slate-600">Belum Ada Proyeksi</span>
                              <span className="mt-1 text-[11px] text-slate-400 max-w-sm">
                                Masukkan data penjualan mingguan. AI memprediksi tren, rekomendasi stok, dan rekomendasi hari belanja aman.
                              </span>
                            </div>
                          ) : (
                            <div className="flex h-full flex-col items-center justify-center py-16 text-slate-400">
                              <Loader2 className="h-8 w-8 animate-spin text-amber-600 mb-2" />
                              <span className="text-xs font-semibold text-slate-600">AI sedang menghitung proyeksi...</span>
                              <span className="mt-1 text-[10px] text-slate-400 italic animate-pulse">
                                Menganalisis tren, deviasi, dan rekomendasi operasional
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
    </>
  );
}
