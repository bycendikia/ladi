import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Package, Smartphone } from "lucide-react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { greetingStyles } from "../lib/ladigift";
import Keychain3D from "./Keychain3D";
import LadiGiftInteractive from "./LadiGiftInteractive";

export const metadata = {
  title: "LadiGift | Gantungan Kunci Akrilik QR & NFC Mulai Rp 8.000",
  description:
    "Gantungan kunci foto akrilik dua sisi (4 x 5,5 cm) dengan scan QR dan tap NFC menuju halaman ucapan personal di ladi.works. Pre-order 3-5 hari kerja.",
};

const physicalSpecs = [
  { label: "Bentuk & ukuran luar", value: "Arc Rectangle, 4 x 5,5 cm + ring logam" },
  { label: "Area insert dalam", value: "3,2 x 4,6 cm (kertas matte inkjet)" },
  { label: "Sisi depan", value: "Foto personal, keluarga, atau sahabat" },
  { label: "Sisi belakang", value: "Desain scan QR dan/atau stiker NFC NTAG213/215" },
  { label: "Kemasan standar", value: "Plastik klip ziplock hologram polos (9 x 12 cm)" },
  { label: "Halaman digital", value: "Akses tanpa aplikasi di ladi.works (hosting Rp 0)" },
];

export default function LadiGiftPage() {
  return (
    <>
      <TopBar />
      <Navbar />

      <main className="bg-white text-[#0f172a]">
        {/* 1. Airy Editorial Hero with Interactive 3D Acrylic Keychain */}
        <section className="relative bg-white border-b border-slate-200 overflow-hidden">
          {/* Subtle 4-column hairline registration grid inspired by vinarstvibilkovi.cz */}
          <div
            aria-hidden="true"
            className="hidden lg:grid grid-cols-4 max-w-6xl mx-auto absolute inset-0 pointer-events-none"
          >
            <div className="border-r border-slate-100" />
            <div className="border-r border-slate-100" />
            <div className="border-r border-slate-100" />
            <div />
          </div>

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#fefce8] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-800">
                  <span className="w-2 h-2 rounded-full bg-[#1853a7]" />
                  <span>LadiGift · Mulai Rp 8.000</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#0f172a]">
                  Ganci foto yang menyimpan{" "}
                  <span className="relative inline-block">
                    <span className="relative z-10 text-[#1853a7]">ucapan</span>
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-1 h-3 bg-[#fef08a] -z-0"
                    />
                  </span>{" "}
                  di dalamnya.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
                  Gantungan kunci akrilik dua sisi ukuran 4 x 5,5 cm. Cukup scan QR atau tap NFC di belakangnya untuk membuka pesan personal, foto, dan suara di browser HP.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#pesan-ladigift"
                    className="inline-flex items-center justify-center h-11 px-6 rounded-[6px] bg-[#0f172a] hover:bg-[#1853a7] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Pesan Pre-Order
                  </a>
                  <a
                    href="#paket-ladigift"
                    className="inline-flex items-center justify-center h-11 px-6 rounded-[6px] border border-[#0f172a] bg-transparent hover:bg-[#fefce8] text-[#0f172a] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Lihat 4 Paket
                  </a>
                </div>
              </div>

              {/* Right: Interactive 3D Keychain */}
              <div className="lg:col-span-6 flex justify-center">
                <Keychain3D />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Calm Asymmetric Split: Real Product Photo & Physical Specs */}
        <section className="py-20 bg-[#fafafa] border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-7">
                <div className="relative aspect-square w-full bg-white border border-slate-200 overflow-hidden">
                  <Image
                    src="/images/ladigift/keychain-both-sides.jpg"
                    alt="Foto asli gantungan kunci akrilik dua sisi LadiGift, sisi depan foto keluarga dan sisi belakang desain kaset dengan QR dan NFC"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </div>
                <p className="text-xs text-slate-500 mt-3">
                  Tampak depan (foto personal) dan belakang (desain scan QR / tap NFC ladi.works).
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1853a7]">
                    Bentuk Fisik &amp; Spesifikasi
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-snug">
                    Sederhana di genggaman, rapi saat dibuka.
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Diproduksi sistem Pre-Order (3 sampai 5 hari kerja) dengan harga terjangkau untuk pelajar maupun kado keluarga.
                  </p>
                </div>

                <dl className="divide-y divide-slate-200 border-t border-b border-slate-200 text-sm">
                  {physicalSpecs.map((item) => (
                    <div key={item.label} className="py-3 flex flex-col gap-0.5">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {item.label}
                      </dt>
                      <dd className="text-slate-900 font-medium">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Three Simple Greeting Page Types (Live Demos) */}
        <section
          id="tipe-ucapan"
          className="py-20 bg-[#eff6ff]/60 border-b border-slate-200"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-blue-200/70 pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1853a7]">
                  Halaman Ucapan (ladi.works)
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                  Tiga gaya halaman ucapan simpel
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-sm">
                Penerima cukup scan QR atau tap NFC. Tidak perlu instal aplikasi apa pun.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {greetingStyles.map((style) => (
                <article
                  key={style.id}
                  className="bg-white border border-slate-200 p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <span className="inline-flex items-center rounded-full border border-slate-200 bg-[#fefce8] px-2.5 py-0.5 text-[11px] font-semibold text-slate-800">
                      {style.label}
                    </span>
                    <h3 className="text-xl font-bold text-[#0f172a]">
                      {style.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {style.desc}
                    </p>
                  </div>

                  <Link
                    href={style.demoPath}
                    className="inline-flex items-center justify-between h-11 px-4 rounded-[6px] border border-[#0f172a] bg-white hover:bg-[#0f172a] hover:text-white text-xs font-semibold uppercase tracking-wider text-[#0f172a] transition-colors"
                  >
                    <span>Coba Contoh Halaman</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4 & 5. Packages Catalog + Complete Pre-Order Form */}
        <LadiGiftInteractive />

        {/* 6. Operational & Shipping Notes */}
        <section className="py-16 bg-[#fafafa]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
            <div className="space-y-2">
              <Package className="w-5 h-5 text-[#1853a7]" aria-hidden="true" />
              <h3 className="font-bold text-[#0f172a]">Sistem Pre-Order</h3>
              <p className="text-slate-600 leading-relaxed">
                Waktu pengerjaan 3 sampai 5 hari kerja setelah foto, ucapan, dan konfirmasi pembayaran atau DP lengkap.
              </p>
            </div>
            <div className="space-y-2">
              <MapPin className="w-5 h-5 text-[#1853a7]" aria-hidden="true" />
              <h3 className="font-bold text-[#0f172a]">Pengiriman</h3>
              <p className="text-slate-600 leading-relaxed">
                Area Bogor bisa COD terjadwal atau kurir instan. Luar kota minimal 3 sampai 5 pcs (boleh mix) dengan bubble wrap dan mailer.
              </p>
            </div>
            <div className="space-y-2">
              <Smartphone className="w-5 h-5 text-[#1853a7]" aria-hidden="true" />
              <h3 className="font-bold text-[#0f172a]">Kanal Resmi</h3>
              <p className="text-slate-600 leading-relaxed">
                WhatsApp 0821-1247-7119, Instagram @ladiworks, dan situs layanandigital.id.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
