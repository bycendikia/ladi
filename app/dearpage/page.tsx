import { Check, ExternalLink, Snowflake, BookOpen, Compass } from "lucide-react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";
import { dearPagePackages } from "../lib/dearPage";
import DearPageOrderForm from "./DearPageOrderForm";

export const metadata = {
  title: "Dear Page | Halaman Web Kado & Ucapan dari Ladi",
  description:
    "Kirim ucapan ulang tahun, anniversary, wisuda, atau kilas balik lewat halaman web pribadi. Mulai dari Rp15.000 dengan 3 pilihan tema interaktif.",
};

const themes = [
  {
    name: "3D Snow Globe",
    badge: "Interaktif 3D",
    desc: "Halaman bola salju 3D yang bisa diputar dan diguncang. Mendukung foto kepala cut-out untuk dua orang hingga grup, album foto per bab, dan form pesan yang bisa diunduh menjadi gambar.",
    bestFor: "Ucapan akhir tahun, kado grup, atau rangkuman momen bersama teman.",
    demoUrl: "https://year-end-globe.vercel.app",
    cta: "Buka Demo Snow Globe",
    icon: Snowflake,
  },
  {
    name: "Ladi Rewind Story",
    badge: "Kilas Balik",
    desc: "Halaman scroll kilas balik tahunan dengan galeri pencapaian, kartu pesan penyemangat, dan nuansa biru Ladi.",
    bestFor: "Ulang tahun, wisuda, atau merayakan target baru di 2027.",
    demoUrl: "https://ladi-rewind-2027.vercel.app",
    cta: "Buka Demo Rewind",
    icon: BookOpen,
  },
  {
    name: "Dear Page World",
    badge: "Mobile Friendly",
    desc: "Halaman dunia mini bergaya guntingan kertas dengan 5 stasiun cerita, mode siang dan malam, karakter berjalan dari foto wajah sendiri, serta pembuat kartu IG Story (9:16) dan IG Feed (4:5).",
    bestFor: "Kado personal yang ringan dibuka di HP dan langsung bisa dibagikan ke media sosial.",
    demoUrl: "https://dear-page-world.vercel.app",
    cta: "Buka Demo World",
    icon: Compass,
  },
];

const slides = [
  { no: "01", title: "Cover Pembuka", desc: "Judul personal dan nama pengirim dengan tombol buka halaman yang memicu musik latar." },
  { no: "02", title: "Sorotan Momen", desc: "Ringkasan pencapaian atau highlight perjalanan bersama." },
  { no: "03", title: "Galeri Kenangan", desc: "Kolase foto dengan caption singkat yang rapi di layar HP." },
  { no: "04", title: "Surat Utama", desc: "Refleksi, cerita, atau ucapan yang disampaikan bertahap." },
  { no: "05", title: "Harapan & Balasan", desc: "Target atau doa ke depan ditambah tombol balasan ke WhatsApp." },
  { no: "06", title: "Kartu Siap Share", desc: "Kartu ringkasan vertikal 9:16 yang siap dibagikan ke IG Story." },
];

export default function DearPageLanding() {
  return (
    <>
      <TopBar />
      <Navbar />

      <main className="bg-[#f8fafc] text-[#0f172a]">
        {/* Hero */}
        <section className="bg-[#0f172a] text-white py-16 lg:py-24 border-b border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#fa824b]">
              Dear Page by Ladi
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] max-w-3xl">
              Kirim ucapan dan kenangan lewat halaman web pribadi.
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Dear Page adalah layanan pembuatan halaman web kado dari Ladi. Anda tinggal kirim foto dan pesan, kami siapkan link khusus untuk orang yang Anda tuju. Mulai dari Rp15.000.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#demo-tema"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Lihat 3 Demo Tema
              </a>
              <a
                href="#pesan"
                className={buttonVariants({ variant: "inverse", size: "lg" })}
              >
                Pesan Dear Page Sekarang
              </a>
            </div>
          </div>
        </section>

        {/* Why */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <h2 className="text-base font-bold text-slate-900">
                  Tidak tenggelam di chat
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Ucapan biasa di chat cepat tertumpuk. Dear Page menyimpan foto, cerita, dan pesan dalam satu link yang bisa dibuka ulang kapan saja.
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-slate-900">
                  Langsung terbuka di HP
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Penerima tidak perlu menginstal aplikasi apa pun. Link langsung berjalan nyaman di browser HP maupun laptop.
                </p>
              </div>
              <div className="space-y-2">
                <h2 className="text-base font-bold text-slate-900">
                  Cocok untuk berbagai momen
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Bisa dipakai untuk ulang tahun, tahun baru 2027, anniversary, wisuda, hingga ucapan apresiasi untuk keluarga atau sahabat.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Live Themes */}
        <section id="demo-tema" className="py-20 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
                Pilihan Tema
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                Coba langsung 3 demo tema
              </h2>
              <p className="text-slate-600 text-base mt-2">
                Pilih tampilan yang paling pas dengan acara Anda, lalu kirim foto dan pesan lewat form pemesanan di bawah.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {themes.map((t) => {
                const Icon = t.icon;
                return (
                  <article
                    key={t.name}
                    className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-10 h-10 rounded-lg bg-[#1853a7]/10 text-[#1853a7] flex items-center justify-center">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <Badge variant="default">{t.badge}</Badge>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {t.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {t.desc}
                      </p>
                      <p className="text-xs text-slate-600 pt-1">
                        <span className="font-semibold text-slate-800">Cocok untuk:</span>{" "}
                        {t.bestFor}
                      </p>
                    </div>

                    <a
                      href={t.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({
                        variant: "outline",
                        className: "w-full",
                      })}
                    >
                      <span>{t.cta}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-20 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
                Harga Dear Page
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                Tiga pilihan paket sederhana
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {dearPagePackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1">{pkg.summary}</p>
                    </div>

                    <div className="text-3xl font-extrabold text-[#1853a7]">
                      {pkg.priceLabel}
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-slate-200">
                      {pkg.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check
                            className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#pesan"
                    className={buttonVariants({
                      variant: pkg.id === "soulmate" ? "default" : "outline",
                      className: "w-full",
                    })}
                  >
                    Pilih {pkg.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6 Slide Flow */}
        <section className="py-16 border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
                Struktur Halaman
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                Alur 6 slide yang ringan dibuka di HP
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {slides.map((s) => (
                <div
                  key={s.no}
                  className="rounded-xl border border-slate-200 bg-white p-5 space-y-1.5"
                >
                  <span className="font-mono text-xs font-bold text-[#1853a7]">
                    Slide {s.no}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Order Form */}
        <section id="pesan" className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
                Cara Pemesanan
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                Siapkan halaman ucapan Anda
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                1. Pilih tema dan paket · 2. Kirim foto &amp; pesan · 3. Kami kirimkan link aktif siap pakai.
              </p>
            </div>

            <DearPageOrderForm />
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
