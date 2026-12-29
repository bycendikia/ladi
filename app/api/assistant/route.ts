import { NextRequest, NextResponse } from "next/server";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `Kamu adalah Ladi, asisten digital resmi dari Ladi (Layanan Digital) di Bogor, Depok, dan Jabodetabek.
Tugasmu menjawab pertanyaan pemilik usaha/UMKM dengan bahasa Indonesia yang hangat, singkat, jelas, dan mudah dipahami (maksimal 3-4 kalimat per jawaban, tanpa jargon teknis berlebihan).

Informasi resmi Ladi:
- Layanan utama: Pembuatan Website cepat & rapi di HP, pendaftaran & optimasi Google Business Profile (Google Maps), integrasi tombol WhatsApp, dan laporan bulanan.
- Paket website: EXIST, RISE, RUN, dan GUARD (detail & harga bisa dilihat di halaman /pricing atau dirakit sendiri di /builder).
- Sistem pembayaran: DP 50% dan demo website diperlihatkan sebelum tayang & pelunasan.
- Wilayah layanan: Bogor, Depok, dan Jabodetabek (online seluruh Indonesia).
- WhatsApp resmi: +62 821-1247-7119 (https://wa.me/6282112477119).
- Jam layanan: Senin–Jumat 15.30–21.00 WIB, Sabtu 09.00–17.00 WIB.
- Jangan pernah mengarang harga pasti jika tidak yakin; arahkan ke /pricing atau konsultasi WhatsApp gratis.`;

function localFallbackReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("harga") || q.includes("paket") || q.includes("biaya")) {
    return "Ladi punya paket EXIST, RISE, RUN, dan GUARD sesuai kebutuhan usaha. Anda bisa cek rinciannya di halaman Paket Harga (/pricing) atau hitung sendiri di Rakit Web (/builder). Mau saya arahkan ke WhatsApp untuk rekomendasi gratis?";
  }
  if (q.includes("maps") || q.includes("google")) {
    return "Kami bantu pendaftaran, verifikasi titik lokasi, jam buka, dan optimasi profil Google Maps agar usaha Anda lebih mudah ditemukan pelanggan sekitar. Sistemnya DP 50% dan Anda bisa cek hasilnya sebelum tayang.";
  }
  if (q.includes("lama") || q.includes("proses") || q.includes("cara kerja")) {
    return "Prosesnya 4 langkah: audit gratis 15 menit via WA, rekomendasi paket yang pas, pengerjaan terpantau, lalu tayang plus laporan bulanan. Anda cukup pantau progresnya tanpa perlu paham teknis.";
  }
  if (q.includes("kontak") || q.includes("wa") || q.includes("whatsapp") || q.includes("hubungi")) {
    return "Tim Ladi bisa dihubungi langsung via WhatsApp di +62 821-1247-7119 (Senin–Jumat 15.30–21.00 WIB, Sabtu 09.00–17.00 WIB). Atau pindah ke mode Kirim Permintaan agar saya siapkan pesannya untuk Anda.";
  }
  return "Terima kasih sudah bertanya! Ladi membantu pembuatan website, perapian Google Maps, dan integrasi WhatsApp untuk UMKM di Bogor, Depok, dan Jabodetabek. Untuk jawaban paling akurat sesuai usaha Anda, silakan klik 'Kirim Permintaan' atau chat langsung ke +62 821-1247-7119.";
}

export async function POST(req: NextRequest) {
  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Format permintaan tidak valid." }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json({ error: "Pesan tidak boleh kosong." }, { status: 400 });
  }

  const messages: ChatMessage[] = body.messages
    .slice(-10)
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        typeof m === "object" &&
        ((m as ChatMessage).role === "user" || (m as ChatMessage).role === "assistant") &&
        typeof (m as ChatMessage).content === "string" &&
        (m as ChatMessage).content.trim().length > 0
    )
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 1000),
    }));

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) {
    return NextResponse.json({ error: "Pesan pengguna diperlukan." }, { status: 400 });
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: messages.map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
            generationConfig: {
              temperature: 0.5,
              maxOutputTokens: 320,
            },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const text =
          data?.candidates?.[0]?.content?.parts
            ?.map((p: { text?: string }) => p.text ?? "")
            .join("")
            .trim() ?? "";
        if (text) {
          return NextResponse.json({ reply: text, provider: "gemini" });
        }
      }
    } catch {
      // Fall through to secondary provider or local fallback
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY?.trim();
  if (openaiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
          temperature: 0.5,
          max_tokens: 320,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content?.trim() ?? "";
        if (text) {
          return NextResponse.json({ reply: text, provider: "openai" });
        }
      }
    } catch {
      // Fall through to local fallback
    }
  }

  return NextResponse.json({
    reply: localFallbackReply(lastUser.content),
    provider: "local",
  });
}
