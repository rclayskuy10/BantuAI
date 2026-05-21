import { GoogleGenAI, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Standard initialization with User-Agent for telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { action, payload } = body;

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({
        error: "GEMINI_API_KEY tidak dikonfigurasi. Silakan tambahkan kunci API di tab Secrets."
      }, { status: 500 });
    }

    if (!action) {
      return NextResponse.json({ error: "Aksi (action) harus ditentukan." }, { status: 400 });
    }

    const modelName = "gemini-3.5-flash";

    switch (action) {
      case "marketing": {
        const { productName, category, description, channel, tone } = payload;
        const prompt = `Buat copywriting pemasaran premium untuk produk UMKM Indonesia berikut:
Nama Produk: ${productName}
Kategori: ${category}
Deskripsi/Spesifikasi: ${description || "Tidak ada deskripsi rinci"}
Kanal Pemasaran: ${channel}
Gaya Bahasa: ${tone}

Format keluaran harus dalam bentuk Markdown yang terstruktur rapi dengan bagian-bagian berikut:
### 1. Headline Menarik 🎯
[Tulis 3 variasi headline pendek, eye-catching, dan memikat di sini]

### 2. Copywriting Utama (Body Copy) ✍️
[Tulis copywriting utama yang persuasif, relevan dengan media sosial ${channel}, menonjolkan manfaat, dan ramah audiens]

### 3. Call to Action (CTA) 🚀
[Tulis 2 alternatif kalimat Call to Action kreatif]

### 4. Hashtag Populer 🏷️
[Sebutkan 5-7 hashtag populer yang paling relevan untuk pasar Indonesia]

### 5. Rekomendasi Waktu Posting ⏰
[Sebutkan hari dan jam posting terbaik beserta alasannya berbasis perilaku konsumen lokal]

### 6. Tips Media/Visual 📸
[Ide konsep visual, pencahayaan, dekorasi latar foto, atau transisi video pendek untuk produk ini]`;

        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            temperature: 0.7,
          }
        });

        return NextResponse.json({ result: response.text });
      }

      case "finance": {
        const { text } = payload;
        const prompt = `Analisis dan catat transaksi keuangan UMKM berikut yang ditulis dalam bahasa alami. Ekstrak rincian pemasukan dan pengeluaran secara tepat dalam format terstruktur.

Teks Transaksi:
"${text}"

Tugas Anda adalah memilah item demi item, menghitung total, serta mengategorikannya. Jika tidak ada tanggal yang tertulis di teks, asumsikan itu transaksinya terjadi "Hari ini" atau tanggal hari ini ${new Date().toLocaleDateString('id-ID')}.`;

        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            temperature: 0.2, // Rendah agar konsisten mencatat angka akurat
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                summary: {
                  type: Type.OBJECT,
                  properties: {
                    totalIncome: { type: Type.NUMBER, description: "Total pemasukan dalam rupiah" },
                    totalOutcome: { type: Type.NUMBER, description: "Total pengeluaran dalam rupiah" },
                    netProfit: { type: Type.NUMBER, description: "Laba bersih dalam rupiah (totalIncome - totalOutcome)" },
                    overview: { type: Type.STRING, description: "Kesimpulan singkat dan saran finansial bersahabat (1-2 kalimat)" }
                  },
                  required: ["totalIncome", "totalOutcome", "netProfit", "overview"]
                },
                transactions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      date: { type: Type.STRING, description: "Tanggal atau keterangan waktu transaksi (misal: 'Hari ini', 'Kemarin', atau tanggal tertentu)" },
                      description: { type: Type.STRING, description: "Nama transaksi atau deskripsi barang/jasa" },
                      type: { type: Type.STRING, description: "Harus 'pemasukan' atau 'pengeluaran'" },
                      amount: { type: Type.NUMBER, description: "Jumlah uang dalam rupiah" },
                      category: { type: Type.STRING, description: "Kategori yang cocok (misal: Bahan Baku, Operasional, Penjualan, Biaya Gas, Sewa, Gaji)" }
                    },
                    required: ["date", "description", "type", "amount", "category"]
                  }
                }
              },
              required: ["summary", "transactions"]
            }
          }
        });

        const outputText = response.text || "{}";
        return NextResponse.json({ result: JSON.parse(outputText) });
      }

      case "chatbot": {
        const { storeInfo, messages } = payload;
        
        // Dapatkan pesan-pesan lampau untuk mempertahankan konteks
        const historyPrompt = messages.map((m: any) => {
          const sender = m.sender === "user" ? "Pelanggan" : "Asisten Toko (AI)";
          return `${sender}: ${m.text}`;
        }).join("\n");

        const prompt = `Anda adalah Asisten WhatsApp / Customer Bot profesional yang ramah, sopan, informatif, dan pandai menutup penjualan untuk UMKM Indonesia berikut:

=== INFORMASI TOKO ===
${storeInfo || "Nama Toko: BantuUMKM Cafe\nProduk: Kopi susu premium, roti bakar cokelat\nJam buka: 09:00 - 21:00\nLokasi: Jakarta Selatan"}
======================

Pelanggan mengirim pesan baru. Jawablah langsung, santun, gunakan sapaan ramah khas Indonesia (kak, sis, mas, gan), tambahkan emoji yang relevan secukupnya (maksimal 3), dan arahkan mereka untuk membuat pesanan jika mereka menunjukkan minat. 

PENTING: Jangan membuat-buat informasi baru di luar dari rincian toko di atas (misal jika tidak ditulis harga atau promo, katakan dengan sopan bahwa Anda akan mengeceknya dahulu dengan pemilik toko).

=== RIWAYAT PERCAKAPAN ===
${historyPrompt}
Asisten Toko (AI):`;

        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            temperature: 0.7,
            systemInstruction: "Anda adalah asisten virtual WhatsApp bisnis UMKM Indonesia. Jawab secara ringkas, terstruktur, ramah, dan solutif."
          }
        });

        return NextResponse.json({ result: response.text });
      }

      case "export": {
        const { indonesianDesc, targetCountry } = payload;
        const prompt = `Sebagai spesialis ekspor dan kurator perdagangan luar negeri dari Indonesia, bantu UMKM ini menyusun paket deskripsi dan strategi go-global untuk pasar ${targetCountry}.

Produk asli Indonesia yang disiapkan:
"${indonesianDesc}"

Tulis tanggapan Anda dalam bentuk Markdown yang terstruktur rapi dengan bagian-bagian berikut:

### 1. Optimized Global Product Name 🏷️
- **English Title:** [Hubungkan dengan tren nama global]
- **Target Language Title (*${targetCountry}*):** [Nama yang ditulis dalam aksara setempat jika relevan, misal Katakana/Kanji/Hangul/Jerman, disertai cara membacanya]

### 2. Indonesian Heritage Storytelling 🏺
[Tulis cerita produk yang mengaitkan warisan lokal Indonesia dengan selera khusus konsumen di ${targetCountry}. Buat emosional, unik, dan menarik]

### 3. Multi-language Description 💬
- **Global Description (English):** [Deskripsi profesional yang menonjolkan keunggulan produk]
- **Local Description (Bahasa Resmi ${targetCountry}):** [Terjemahan deskripsi yang alami, sopan, dan sesuai tata bahasa setempat]

### 4. Cultural & Packaging Insights 📦
[Berikan 3 poin penting tentang preferensi konsumen di ${targetCountry} terkait warna, kemasan, kepuasan visual, serta aturan tidak tertulis/pantangan di negara tersebut]

### 5. Essential Certifications & Documents 🧪
[Sebutkan 3-5 dokumen sertifikasi wajib yang mutlak diperlukan untuk mengekspor makanan/barang jenis ini ke ${targetCountry}, misalnya FDA, Halal, Phytosanitary, EU CE Mark, dll. sesuai kecocokan produk]`;

        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            temperature: 0.6,
          }
        });

        return NextResponse.json({ result: response.text });
      }

      case "analytics": {
        const { category, baselineData } = payload;
        const prompt = `Analisis data penjualan historis mingguan berikut untuk UMKM kategori "${category}" dan berikan proyeksi analitik prediktif yang informatif, ramah, kritis, dan sangat praktis untuk dipahami oleh pelaku usaha mikro.

=== DATA PENJUALAN MINGGUAN ===
${baselineData}
===============================

Berikan tanggapan komprehensif dalam bentuk Markdown dengan poin-poin berikut:

### 1. Analisis Tren Penjualan Saat Ini 📈
[Bahas jam/hari tersibuk, produk bintang, tren kenaikan/penurunan omzet, dan analisis mengapa pola ini terjadi]

### 2. Prediksi Penjualan 2 Minggu ke Depan 🔮
[Berikan proyeksi kuantitatif berupa persentase perkiraan peningkatan penjualan dan apa yang memicu kenaikan atau potensial hambatan tersebut]

### 3. Rekomendasi Hari & Stok Belanja (Stock Threshold Check) 🛒
[Secara taktis jelaskan kapan hari terbaik untuk belanja bahan baku agar tidak menumpuk tapi tidak pernah kehabisan saat weekend, serta tentukan jumlah stok minimum aman]

### 4. Strategi Mendongkrak Penjualan Hari Sepi 🎯
[Berikan 2 ide promosi kreatif non-teknis yang sangat mudah dicoba di warung/toko langsung untuk meningkatkan kunjungan di hari-hari yang sepi berdasarkan pola data di atas]`;

        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            temperature: 0.61,
          }
        });

        return NextResponse.json({ result: response.text });
      }

      default:
        return NextResponse.json({ error: "Aksi tidak dikenali." }, { status: 400 });
    }
  } catch (error: any) {
    console.error("Gemini API server route error:", error);
    return NextResponse.json({
      error: error.message || "Terjadi kesalahan internal ketika menghubungi Gemini AI."
    }, { status: 500 });
  }
}
