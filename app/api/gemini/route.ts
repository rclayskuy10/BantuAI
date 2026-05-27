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
        const prompt = `Anda adalah copywriter brand premium untuk UMKM Indonesia.

      Tugas Anda adalah menulis copywriting yang modern, ringkas, persuasif, dan berkelas berdasarkan informasi berikut:
      Nama Produk: ${productName}
      Kategori: ${category}
      Deskripsi/Spesifikasi: ${description || "Tidak ada deskripsi rinci"}
      Kanal Pemasaran: ${channel}
      Gaya Bahasa: ${tone}

      Aturan penting:
      - Hindari emoji, clickbait murahan, dan gaya spam.
      - Gunakan bahasa Indonesia yang natural, bersih, dan elegan.
      - Kalimat singkat, mudah discan, dan fokus pada manfaat inti.
      - Tonjolkan nilai unik produk dan alasan untuk percaya.
      - Hindari paragraf terlalu panjang.

      Format output HARUS dalam Markdown dengan struktur berikut:

      # Headline Utama
      - [3 variasi headline pendek dan premium]

      ## Caption Utama
      [2-3 kalimat untuk Instagram ${channel} dengan tone ${tone}]

      ## Hook Marketing
      [1-2 kalimat pembuka yang kuat dan relatable]

      ## CTA
      - [2 opsi CTA ringkas]

      ## Hashtag
      [#tag1 #tag2 #tag3 #tag4 #tag5 #tag6]

      ## Ide Visual
      - [4-6 ide visual yang modern dan estetik]

      ## Tone Brand
      - [3 kata kunci tone brand]`;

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

        const prompt = `Anda adalah simulator latihan balas pesan pelanggan (bukan chatbot WhatsApp aktif) yang ramah, sopan, informatif, dan pandai menutup penjualan untuk UMKM Indonesia berikut:

=== INFORMASI TOKO ===
${storeInfo || "Nama Toko: BantuUMKM Cafe\nProduk: Kopi susu premium, roti bakar cokelat\nJam buka: 09:00 - 21:00\nLokasi: Jakarta Selatan"}
======================

Pelanggan mengirim pesan baru. Jawablah langsung, santun, gunakan sapaan ramah khas Indonesia (kak, sis, mas, gan), tambahkan emoji yang relevan secukupnya (maksimal 3), dan arahkan mereka untuk membuat pesanan jika mereka menunjukkan minat. 

PENTING: Jangan membuat-buat informasi baru di luar dari rincian toko di atas (misal jika tidak ditulis harga atau promo, katakan dengan sopan bahwa Anda akan mengeceknya dahulu dengan pemilik toko).
CATATAN: Ini latihan internal. Jangan menyatakan terhubung ke WhatsApp, tidak menyebut diri sebagai bot, dan tidak mengirim pesan nyata.

=== RIWAYAT PERCAKAPAN ===
${historyPrompt}
Asisten Toko (AI):`;

        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            temperature: 0.7,
            systemInstruction: "Anda adalah simulator latihan balas pesan pelanggan UMKM Indonesia (bukan chatbot WhatsApp live). Jawab ringkas, terstruktur, ramah, dan solutif."
          }
        });

        return NextResponse.json({ result: response.text });
      }

      case "export": {
        const { indonesianDesc, targetCountry } = payload;
        const prompt = `You are an expert global product marketing AI.

      Your task is to generate structured export-ready product content for international markets.

      RULES:
      - Use clean formatting
      - DO NOT use markdown symbols like * or #
      - Emoji are allowed
      - Output must be easy to copy-paste
      - Use consistent section titles
      - Avoid overly long paragraphs
      - Make the result professional and production-ready
      - Do not add explanations outside the requested format

      OUTPUT FORMAT:

      🌍 Product Name (English):
      [content]

      🌏 Product Name (Target Country Language):
      [content]

      📝 Product Story:
      [content]

      💬 Global Description:
      [content]

      🌐 Local Market Description:
      [content]

      📦 Packaging Recommendations:
      1. [content]
      2. [content]
      3. [content]

      🧪 Required Certifications:
      1. [content]
      2. [content]
      3. [content]

      🎯 Target Market:
      - [content]
      - [content]

      ✨ Key Benefits:
      - [content]
      - [content]
      - [content]

      ⚠️ Important Notes:
      - [content]

      ADDITIONAL RULES:
      - Never use * symbols
      - Never use markdown headings
      - Never wrap output inside code blocks
      - Keep formatting neat and readable
      - Make the tone premium and modern
      - Optimize content for international buyers
      - Adapt cultural references to the target country
      - Focus on export or business readiness

      If the user provides a product, automatically generate:
      - Branding angle
      - Storytelling
      - Market positioning
      - Packaging strategy
      - Certification recommendations
      - Consumer psychology insights

      INPUT:
      Target country: ${targetCountry}
      Product description: ${indonesianDesc}`;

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

      Tulis jawaban dalam teks polos (tanpa Markdown), tanpa bullet, tanpa emoji, dan tanpa simbol dekoratif. Gunakan format empat bagian di bawah ini, masing-masing berupa 3 sampai 6 kalimat singkat.

      Bagian 1 - Analisis Tren Penjualan Saat Ini
      Bahas jam atau hari tersibuk, produk bintang, tren naik turun omzet, dan alasan pola tersebut terjadi.

      Bagian 2 - Prediksi Penjualan 2 Minggu ke Depan
      Berikan proyeksi kuantitatif berupa persentase perkiraan peningkatan atau penurunan, serta faktor pemicu dan hambatan utama.

      Bagian 3 - Rekomendasi Hari dan Stok Belanja
      Jelaskan kapan hari terbaik untuk belanja bahan baku agar tidak menumpuk namun tidak kekurangan saat akhir pekan, serta berikan jumlah stok minimum aman jika memungkinkan.

      Bagian 4 - Strategi Mendongkrak Penjualan Hari Sepi
      Berikan dua ide promosi non-teknis yang mudah dicoba di warung atau toko untuk menaikkan kunjungan di hari sepi.`;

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
