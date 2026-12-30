import Image from "next/image";
import { ExternalLink, MessageCircle } from "lucide-react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { dearPageThemes } from "../lib/dearPage";
import DearPageInteractive from "./DearPageInteractive";

export const metadata = {
  title: "Dear Page | Halaman Web Kado & Ucapan dari Ladi",
  description:
    "Kirim ucapan ulang tahun, anniversary, wisuda, atau kilas balik lewat halaman web pribadi. Mulai dari Rp15.000 dengan 3 pilihan tema interaktif.",
};

const occasionTags = [
  { label: "Ulang Tahun", bg: "bg-[#fef9c3]", rotate: "-rotate-2" },
  { label: "Kilas Balik 2027", bg: "bg-[#fa824b]", rotate: "rotate-1" },
  { label: "Anniversary", bg: "bg-white", rotate: "-rotate-1" },
  { label: "Wisuda", bg: "bg-[#dbeafe]", rotate: "rotate-2" },
  { label: "Kado Sahabat", bg: "bg-[#bbf7d0]", rotate: "-rotate-1" },
  { label: "Ucapan Keluarga", bg: "bg-[#fff7ed]", rotate: "rotate-1" },
  { label: "Apresiasi Tim", bg: "bg-[#e0e7ff]", rotate: "-rotate-2" },
];

const themeCardTints = [
  { bg: "bg-[#eff6ff]", badgeBg: "bg-[#dbeafe]", shadow: "shadow-[5px_5px_0_#0f172a]" },
  { bg: "bg-[#fff7ed]", badgeBg: "bg-[#fed7aa]", shadow: "shadow-[5px_5px_0_#0f172a]" },
  { bg: "bg-[#fef9c3]", badgeBg: "bg-white", shadow: "shadow-[5px_5px_0_#0f172a]" },
];

const slides = [
  {
    no: "01",
    title: "Cover pembuka",
    desc: "Judul personal dan nama pengirim dengan tombol buka yang memicu musik latar.",
    accent: "bg-[#fa824b]",
  },
  {
    no: "02",
    title: "Sorotan momen",
    desc: "Ringkasan pencapaian atau cerita utama selama perjalanan bersama.",
    accent: "bg-[#fef9c3]",
  },
  {
    no: "03",
    title: "Galeri kenangan",
    desc: "Kolase foto dengan caption singkat yang nyaman dibaca di layar HP.",
    accent: "bg-[#bfdbfe]",
  },
  {
    no: "04",
    title: "Surat utama",
    desc: "Pesan, cerita, atau ucapan yang Anda sampaikan secara bertahap.",
    accent: "bg-[#bbf7d0]",
  },
  {
    no: "05",
    title: "Harapan dan balasan",
    desc: "Doa atau target ke depan, ditambah tombol balas langsung ke WhatsApp.",
    accent: "bg-[#fed7aa]",
  },
  {
    no: "06",
    title: "Kartu siap share",
    desc: "Kartu ringkasan vertikal 9:16 yang siap dibagikan ke IG Story.",
    accent: "bg-[#e0e7ff]",
  },
];

export default function DearPageLanding() {
  return (
    <>
      <TopBar />
      <Navbar />

      <main className="bg-white text-[#0f172a]">
        {/* 1. Playful Ladi-Blue Dotted Hero */}
        <section
          className="bg-[#1853a7] text-white border-b-2 border-[#0f172a] overflow-hidden"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1.5px, transparent 1.5px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-block -rotate-2 px-3 py-1 rounded-lg border-2 border-[#0f172a] bg-[#fef9c3] text-[#0f172a] text-xs font-extrabold uppercase tracking-wider shadow-[3px_3px_0_#0f172a]">
                  Dear Page by Ladi
                </span>

                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                  Kirim ucapan dan kenangan lewat{" "}
                  <span className="inline-block -rotate-1 px-3 py-1 mt-1 rounded-xl border-2 border-[#0f172a] bg-[#fa824b] text-[#0f172a] shadow-[4px_4px_0_#0f172a]">
                    halaman web pribadi
                  </span>
                </h1>

                <p className="text-blue-50 text-base sm:text-lg leading-relaxed max-w-xl">
                  Anda tinggal kirim foto dan teks ucapan. Tim Ladi menyiapkan link khusus untuk orang yang Anda tuju, mulai dari Rp15.000.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#demo-tema"
                    className="min-h-[48px] px-6 rounded-xl border-2 border-[#0f172a] bg-[#fa824b] hover:bg-[#f06e33] text-[#0f172a] font-extrabold text-sm inline-flex items-center justify-center shadow-[4px_4px_0_#0f172a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                  >
                    Lihat 3 demo tema
                  </a>
                  <a
                    href="#pesan"
                    className="min-h-[48px] px-6 rounded-xl border-2 border-[#0f172a] bg-white hover:bg-[#fef9c3] text-[#0f172a] font-extrabold text-sm inline-flex items-center justify-center shadow-[4px_4px_0_#0f172a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                  >
                    Pesan Dear Page
                  </a>
                </div>
              </div>

              {/* Right Layered Real Screenshot Collage */}
              <div className="lg:col-span-6 relative">
                <div className="grid grid-cols-2 gap-4 items-center">
                  <a
                    href={dearPageThemes[0].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-2 -rotate-1 hover:rotate-0 transition-transform rounded-2xl border-2 border-[#0f172a] bg-white overflow-hidden shadow-[6px_6px_0_#0f172a]"
                    aria-label="Buka demo 3D Snow Globe"
                  >
                    <div className="h-7 px-3 bg-[#fef9c3] border-b-2 border-[#0f172a] flex items-center justify-between">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full border border-[#0f172a] bg-[#fa824b]" />
                        <span className="w-2.5 h-2.5 rounded-full border border-[#0f172a] bg-white" />
                        <span className="w-2.5 h-2.5 rounded-full border border-[#0f172a] bg-[#93c5fd]" />
                      </div>
                      <span className="text-[10px] font-bold text-[#0f172a]">
                        3D Snow Globe
                      </span>
                    </div>
                    <div className="relative aspect-[16/9] w-full bg-slate-100">
                      <Image
                        src={dearPageThemes[0].image}
                        alt={dearPageThemes[0].imageAlt}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        priority
                      />
                    </div>
                  </a>

                  <a
                    href={dearPageThemes[1].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rotate-1 hover:rotate-0 transition-transform rounded-xl border-2 border-[#0f172a] bg-white overflow-hidden shadow-[4px_4px_0_#0f172a]"
                    aria-label="Buka demo Ladi Rewind Story"
                  >
                    <div className="relative aspect-[16/10] w-full bg-slate-100">
                      <Image
                        src={dearPageThemes[1].image}
                        alt={dearPageThemes[1].imageAlt}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 1024px) 50vw, 24vw"
                      />
                    </div>
                  </a>

                  <a
                    href={dearPageThemes[2].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-rotate-1 hover:rotate-0 transition-transform rounded-xl border-2 border-[#0f172a] bg-white overflow-hidden shadow-[4px_4px_0_#0f172a]"
                    aria-label="Buka demo Dear Page World"
                  >
                    <div className="relative aspect-[16/10] w-full bg-slate-100">
                      <Image
                        src={dearPageThemes[2].image}
                        alt={dearPageThemes[2].imageAlt}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 1024px) 50vw, 24vw"
                      />
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Dark Sticker Ribbon */}
        <section
          aria-label="Contoh momen untuk Dear Page"
          className="bg-[#0f172a] py-5 border-b-2 border-[#0f172a]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-3">
            {occasionTags.map((tag) => (
              <span
                key={tag.label}
                className={`px-3.5 py-1.5 rounded-xl border-2 border-[#0f172a] text-[#0f172a] text-xs font-extrabold ${tag.bg} ${tag.rotate}`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </section>

        {/* 3. Why Band (3 Color-Coded Cards) */}
        <section className="py-16 bg-white border-b-2 border-[#0f172a]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border-2 border-[#0f172a] bg-[#fff7ed] p-6 shadow-[4px_4px_0_#0f172a] space-y-2">
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Tidak tenggelam di chat
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Ucapan biasa di grup cepat tertumpuk. Dear Page menyimpan foto, cerita, dan pesan Anda dalam satu link yang bisa dibuka ulang kapan saja.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-[#0f172a] bg-[#eff6ff] p-6 shadow-[4px_4px_0_#0f172a] space-y-2">
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Langsung terbuka di HP
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Penerima tidak perlu menginstal aplikasi apa pun. Link langsung terbuka di browser HP maupun laptop.
                </p>
              </div>
              <div className="rounded-2xl border-2 border-[#0f172a] bg-[#fef9c3] p-6 shadow-[4px_4px_0_#0f172a] space-y-2">
                <h2 className="text-lg font-extrabold text-[#0f172a]">
                  Bisa disesuaikan acara
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Anda memilih tema yang paling pas dengan acaranya, lalu kami ganti foto, nama, dan teks ucapan sesuai permintaan.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 3 Live Themes with Real Screenshots Above Every Card */}
        <section
          id="demo-tema"
          className="py-20 bg-[#fff7ed] border-b-2 border-[#0f172a]"
          style={{
            backgroundImage: "radial-gradient(rgba(194,65,12,0.14) 1.5px, transparent 1.5px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block -rotate-1 px-3 py-1 rounded-lg border-2 border-[#0f172a] bg-white text-[#c2410c] text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#0f172a]">
                Pilihan 3 tema
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                Coba langsung{" "}
                <span className="inline-block rotate-1 px-2.5 py-0.5 rounded-xl border-2 border-[#0f172a] bg-[#1853a7] text-white shadow-[3px_3px_0_#0f172a]">
                  demo hidupnya
                </span>
              </h2>
              <p className="text-slate-700 text-base">
                Klik gambar atau tombol di bawah untuk mencoba setiap tema di browser.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dearPageThemes.map((t, idx) => {
                const tint = themeCardTints[idx % themeCardTints.length];
                return (
                  <article
                    key={t.id}
                    className={`rounded-2xl border-2 border-[#0f172a] ${tint.bg} ${tint.shadow} overflow-hidden flex flex-col justify-between group`}
                  >
                    <div>
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block relative aspect-[16/10] w-full bg-slate-100 border-b-2 border-[#0f172a] overflow-hidden"
                        aria-label={`Buka demo ${t.name}`}
                      >
                        <Image
                          src={t.image}
                          alt={t.imageAlt}
                          fill
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </a>

                      <div className="p-6 space-y-3">
                        <span
                          className={`inline-block -rotate-1 px-2.5 py-0.5 rounded-lg border-2 border-[#0f172a] ${tint.badgeBg} text-[#0f172a] text-xs font-extrabold`}
                        >
                          {t.badge}
                        </span>
                        <h3 className="text-xl font-extrabold text-[#0f172a]">
                          {t.name}
                        </h3>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {t.desc}
                        </p>
                        <p className="text-xs text-slate-700 pt-1">
                          <span className="font-bold text-[#0f172a]">Cocok untuk:</span>{" "}
                          {t.bestFor}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[46px] px-4 rounded-xl border-2 border-[#0f172a] bg-white hover:bg-[#0f172a] hover:text-white text-[#0f172a] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-[3px_3px_0_#0f172a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                      >
                        <span>{t.cta}</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Pricing + Interactive Order Form */}
        <DearPageInteractive />

        {/* 6. 6-Slide Flow (Playful Dark Band with Colored Offset Shadows) */}
        <section
          className="py-20 bg-[#0f172a] text-white border-b-2 border-[#0f172a]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block rotate-1 px-3 py-1 rounded-lg border-2 border-white/20 bg-[#1853a7] text-white text-xs font-extrabold uppercase tracking-wider">
                Alur 6 slide
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Ringan dibuka di layar HP
              </h2>
              <p className="text-slate-300 text-base">
                Setiap pesanan Dear Page tersusun dalam enam bagian singkat yang mudah diikuti penerima.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {slides.map((s) => (
                <div
                  key={s.no}
                  className="rounded-2xl border-2 border-slate-700 bg-slate-900 p-6 space-y-3 shadow-[4px_4px_0_#fa824b]"
                >
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-lg border-2 border-[#0f172a] ${s.accent} text-[#0f172a] font-mono text-xs font-extrabold`}
                  >
                    Slide {s.no}
                  </span>
                  <h3 className="text-lg font-bold text-white">{s.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Closing CTA Band */}
        <section className="py-16 bg-[#fa824b] text-[#0f172a]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Siapkan halaman ucapan untuk momen berikutnya
            </h2>
            <p className="text-base text-[#0f172a]/90 max-w-xl mx-auto">
              Konsultasikan tema, jumlah foto, dan teks ucapan Anda bersama tim Ladi.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href="#pesan"
                className="min-h-[48px] px-6 rounded-xl border-2 border-[#0f172a] bg-white hover:bg-[#fef9c3] text-[#0f172a] font-extrabold text-sm inline-flex items-center justify-center shadow-[4px_4px_0_#0f172a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                Isi form pesanan
              </a>
              <a
                href="https://wa.me/6282112477119?text=Halo%20Ladi,%20saya%20mau%20tanya%20tentang%20Dear%20Page%20(mulai%20Rp15.000)."
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 rounded-xl border-2 border-[#0f172a] bg-[#0f172a] hover:bg-slate-800 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-[4px_4px_0_#1853a7] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Hubungi tim Ladi</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
