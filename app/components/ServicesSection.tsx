"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, MessageCircle } from "lucide-react";
import { ServicePackage } from "@/app/lib/storage";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";
import { cn } from "@/app/lib/utils";

const curatedFeatureDescs: Record<string, string> = {
  "Landing Page Cepat 1 Halaman":
    "Tampilan profesional dan cepat saat dibuka di HP maupun komputer.",
  "Setup & Verifikasi Google Business Profile":
    "Titik peta Google Maps resmi lengkap dengan nama, alamat, foto, dan jam operasional.",
  "Tombol Order WhatsApp Otomatis":
    "Calon pembeli cukup tekan satu tombol untuk langsung chat ke nomor Anda.",
  "Aktif & Siap Pakai dalam 5 Hari Kerja":
    "Pengerjaan cepat dan siap pakai tanpa Anda repot urusan teknis.",
  "Konsultasi & Audit Digital 10 Poin Gratis":
    "Pemeriksaan kecepatan website, SEO, dan profil Google Maps bisnis Anda.",
  "Website Lengkap 5–7 Halaman":
    "Halaman Beranda, Layanan, Galeri, Tentang Kami, dan Kontak resmi.",
  "Website Lengkap 5–7 Halaman (Menu, Galeri, Profil)":
    "Halaman Beranda, Layanan, Galeri, Tentang Kami, dan Kontak resmi.",
  "Terhubung Google Analytics":
    "Pantau jumlah pengunjung secara jelas setiap hari.",
  "Terhubung Google Analytics (Pantau Pengunjung)":
    "Pantau jumlah pengunjung secara jelas setiap hari.",
  "Desain Khusus Brand Anda":
    "Tampilan sesuai warna dan karakter usaha Anda, responsif di HP.",
  "Desain Khusus Brand Anda (Responsif di HP)":
    "Tampilan sesuai warna dan karakter usaha Anda, responsif di HP.",
  "Gratis Laporan Performa Perdana (30 Hari)":
    "Laporan pengunjung dan klik WhatsApp dikirim 30 hari setelah website tayang.",
  "Katalog Produk / Sistem Booking Terpadu":
    "Pelanggan bisa memesan produk atau menjadwalkan layanan 24 jam.",
  "Integrasi Pembayaran QRIS Otomatis":
    "Mendukung pembayaran bank dan dompet digital langsung ke rekening Anda.",
  "WhatsApp Auto-Reply Template":
    "Format balasan pesan otomatis agar pesanan pembeli cepat terlayani.",
  "Siap Jualan Mandiri 24 Jam Nonstop":
    "Proses pemesanan berjalan otomatis tanpa perlu balas chat manual satu per satu.",
  "Semua Fitur Paket RISE Lengkap":
    "Seluruh fitur, analitik, dan integrasi dari Paket RISE sudah termasuk.",
  "Website Dipantau 24 Jam":
    "Pemantauan keamanan dan stabilitas server agar website selalu aktif.",
  "Website dipantau 24 jam":
    "Pemantauan keamanan dan stabilitas server agar website selalu aktif.",
  "Bebas Error & Maintenance Rutin":
    "Perawatan domain, hosting, dan SSL secara rutin.",
  "Bebas error & maintenance rutin":
    "Perawatan domain, hosting, dan SSL secara rutin.",
  "Update Konten Rutin":
    "Ganti harga, tambah foto produk, atau info baru cukup kirim lewat WA.",
  "Update konten rutin":
    "Ganti harga, tambah foto produk, atau info baru cukup kirim lewat WA.",
  "Laporan Pengunjung Dikirim Tiap Bulan ke WhatsApp":
    "Laporan angka pengunjung dikirim ke WhatsApp setiap akhir bulan.",
  "Laporan Pengunjung dikirim tiap bulan ke WhatsApp":
    "Laporan angka pengunjung dikirim ke WhatsApp setiap akhir bulan.",
};

function parseFeatures(
  deliverablesRaw: string | undefined
): Array<{ title: string; desc: string }> {
  if (!deliverablesRaw) return [];
  let list: unknown[] = [];
  try {
    const parsed = JSON.parse(deliverablesRaw);
    list = Array.isArray(parsed) ? parsed : [deliverablesRaw];
  } catch {
    list = deliverablesRaw
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  return list.slice(0, 4).map((item) => {
    if (typeof item === "object" && item !== null && "title" in item) {
      const obj = item as { title?: unknown; desc?: unknown };
      const title = String(obj.title ?? "");
      return {
        title,
        desc: obj.desc
          ? String(obj.desc)
          : curatedFeatureDescs[title] ||
            "Termasuk dalam standar pengerjaan Ladi.",
      };
    }
    const str = String(item).trim();
    if (curatedFeatureDescs[str]) {
      return { title: str, desc: curatedFeatureDescs[str] };
    }
    if (str.includes(" - ")) {
      const [t, ...r] = str.split(" - ");
      return { title: t.trim(), desc: r.join(" - ").trim() };
    }
    if (str.includes(": ")) {
      const [t, ...r] = str.split(": ");
      return { title: t.trim(), desc: r.join(": ").trim() };
    }
    return {
      title: str,
      desc: "Termasuk dalam standar pengerjaan Ladi.",
    };
  });
}

const defaultPackages = [
  {
    id: "exist",
    tag: "Pemula",
    name: "Paket EXIST",
    slug: "paket-exist",
    price: "Rp 500.000",
    period: "Sekali Bayar · 5–7 Hari Kerja",
    subtitle: "Bisnis muncul resmi di internet",
    summary:
      "Untuk UMKM yang ingin mulai terlihat online dengan biaya terjangkau dan titik Google Maps resmi.",
    waMessage:
      "Halo Ladi, saya tertarik dengan Paket EXIST (Rp 500.000).",
    badgePopular: false,
    features: [
      {
        title: "Landing Page Cepat 1 Halaman",
        desc: "Tampilan rapi dan cepat dibuka di HP maupun komputer.",
      },
      {
        title: "Setup & Verifikasi Google Business Profile",
        desc: "Titik Google Maps resmi lengkap dengan alamat, foto, dan jam buka.",
      },
      {
        title: "Tombol Order WhatsApp Otomatis",
        desc: "Calon pembeli cukup satu klik untuk chat ke nomor Anda.",
      },
      {
        title: "Basic SEO On-Page & Revisi Minor",
        desc: "Struktur halaman rapi untuk pencarian dasar dan revisi minor.",
      },
    ],
  },
  {
    id: "rise",
    tag: "Paling Dipilih",
    name: "Paket RISE",
    slug: "paket-rise",
    price: "Rp 1.500.000",
    period: "Sekali Bayar · 10–14 Hari Kerja",
    subtitle: "Profil lengkap untuk usaha jasa atau toko",
    summary:
      "Untuk bisnis yang ingin tampil lebih profesional dan lebih mudah ditemukan di pencarian lokal Google.",
    waMessage:
      "Halo Ladi, saya tertarik dengan Paket RISE (Rp 1.500.000).",
    badgePopular: true,
    features: [
      {
        title: "Website Lengkap 5–7 Halaman",
        desc: "Beranda, Layanan, Galeri, Tentang Kami, dan Kontak resmi.",
      },
      {
        title: "Optimasi Titik Google Maps Lokal",
        desc: "Akurasi pin peta, kata kunci lokal, dan panduan ulasan pertama.",
      },
      {
        title: "Terhubung Google Analytics 4",
        desc: "Pantau jumlah pengunjung website secara transparan.",
      },
      {
        title: "Laporan Performa Perdana (30 Hari)",
        desc: "Ringkasan pengunjung dan klik WhatsApp dikirim ke WhatsApp Anda.",
      },
    ],
  },
  {
    id: "run",
    tag: "Toko & Booking",
    name: "Paket RUN",
    slug: "paket-run",
    price: "Rp 3.500.000",
    period: "Sekali Bayar · 18–21 Hari Kerja",
    subtitle: "Sistem toko online dan booking mandiri",
    summary:
      "Untuk usaha yang ingin menerima pesanan dan jadwal layanan otomatis 24 jam dengan QRIS.",
    waMessage:
      "Halo Ladi, saya tertarik dengan Paket RUN (Rp 3.500.000).",
    badgePopular: false,
    features: [
      {
        title: "Katalog Produk / Sistem Booking Terpadu",
        desc: "Pelanggan memesan produk atau jadwal layanan secara mandiri.",
      },
      {
        title: "Integrasi Pembayaran QRIS Otomatis",
        desc: "Akun merchant resmi atas nama rekening usaha Anda.",
      },
      {
        title: "WhatsApp Auto-Reply Template",
        desc: "Format balasan otomatis agar pesan pembeli cepat ditanggapi.",
      },
      {
        title: "Laporan Dampak 3 Bulan",
        desc: "Pendampingan performa bulanan selama 3 bulan pertama.",
      },
    ],
  },
  {
    id: "guard",
    tag: "Perawatan",
    name: "Paket GUARD",
    slug: "paket-guard",
    price: "Rp 500.000",
    period: "/ bulan (rakit modul mulai Rp 300.000/bln)",
    subtitle: "Perawatan rutin aset digital usaha",
    summary:
      "Bukan pembuatan website baru. Layanan merawat website, Google Maps, media sosial, dan WhatsApp Bisnis secara berkala.",
    waMessage:
      "Halo Ladi, saya tertarik berlangganan Paket GUARD (Rp 500.000/bulan).",
    badgePopular: false,
    features: [
      {
        title: "Pemeliharaan Website 24 Jam",
        desc: "Uptime, SSL, backup berkala, dan perbaikan bug rutin.",
      },
      {
        title: "Perawatan Google Maps",
        desc: "Jam buka, foto lokasi, dan pemantauan ulasan tetap terbarui.",
      },
      {
        title: "Perawatan Profil Media Sosial",
        desc: "Merapikan tautan bio, sorotan produk, dan banner promo rutin.",
      },
      {
        title: "Laporan Bulanan Terpadu",
        desc: "Ringkasan performa dikirim setiap bulan lewat WhatsApp.",
      },
    ],
  },
];

interface ServicesSectionProps {
  packages?: ServicePackage[];
}

export default function ServicesSection({
  packages: dbPackages,
}: ServicesSectionProps = {}) {
  const displayList =
    dbPackages && dbPackages.length > 0
      ? dbPackages.map((pkg) => {
          const feats = parseFeatures(pkg.deliverables);
          const formattedPrice =
            pkg.price.startsWith("Rp") || pkg.price.startsWith("Mulai")
              ? pkg.price
              : `Rp ${pkg.price}`;

          return {
            id: pkg.slug || String(pkg.id),
            tag: pkg.tag || "Paket Ladi",
            name: pkg.name,
            slug: pkg.slug,
            price: formattedPrice,
            period: pkg.period || pkg.timeline || "Sekali Bayar",
            subtitle: pkg.subtitle || "",
            summary: pkg.target_audience || pkg.subtitle || "",
            waMessage:
              pkg.cta_whatsapp_text ||
              `Halo Ladi, saya tertarik dengan ${pkg.name} (${formattedPrice}).`,
            badgePopular: Boolean(pkg.badge_popular),
            features:
              feats.length > 0
                ? feats
                : [
                    {
                      title: "Fitur Lengkap",
                      desc: "Dikerjakan lengkap oleh tim Ladi hingga siap pakai.",
                    },
                  ],
          };
        })
      : defaultPackages;

  const defaultIndex = Math.max(
    0,
    displayList.findIndex((p) => p.badgePopular)
  );
  const [activeTab, setActiveTab] = useState(defaultIndex);
  const current = displayList[activeTab] || displayList[0];

  return (
    <section id="layanan" className="py-20 md:py-24 bg-[#f8fafc] border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
            Paket Layanan
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
            Pilih sesuai kebutuhan usaha
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Harga jelas di awal. Semua paket dikerjakan sampai siap dipakai.
          </p>
        </div>

        {/* Horizontal Segmented Tabs (shadcn-style + motion layoutId) */}
        <div
          role="tablist"
          aria-label="Pilih Paket Ladi"
          className="flex items-center gap-1 p-1.5 rounded-xl bg-slate-200/70 overflow-x-auto mb-8"
        >
          {displayList.map((pkg, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={pkg.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(idx)}
                className={cn(
                  "relative flex-1 min-w-[120px] min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors",
                  isActive
                    ? "text-[#0f172a]"
                    : "text-slate-600 hover:text-slate-900"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="service-tab-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{pkg.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Package Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-9 space-y-7"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2">
                  <Badge variant={current.badgePopular ? "accent" : "default"}>
                    {current.tag}
                  </Badge>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
                  {current.name}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {current.summary}
                </p>
              </div>

              <div className="sm:text-right shrink-0">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#1853a7]">
                  {current.price}
                </div>
                <div className="text-xs text-slate-600 mt-1">{current.period}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {current.features.map((f, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {f.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-slate-600">
                {current.slug === "paket-guard"
                  ? "Bebas pilih modul tanpa kontrak mengikat."
                  : "DP 50% di awal. Pelunasan setelah website siap tayang."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                {current.slug === "paket-guard" ? (
                  <Link
                    href="/services/paket-guard#rakit-guard"
                    className={buttonVariants({ variant: "default" })}
                  >
                    Rakit Paket GUARD
                  </Link>
                ) : (
                  <Link
                    href={`/checkout/${current.slug}`}
                    className={buttonVariants({ variant: "default" })}
                  >
                    Pesan {current.name}
                  </Link>
                )}

                <Link
                  href={`/services/${current.slug}`}
                  className={buttonVariants({ variant: "outline" })}
                >
                  Lihat Detail
                </Link>

                <a
                  href={`https://wa.me/6282112477119?text=${encodeURIComponent(
                    current.waMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "ghost" })}
                  aria-label={`Tanya ${current.name} lewat WhatsApp`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="text-center text-sm text-slate-600 mt-6">
          Belum yakin pilih yang mana?{" "}
          <Link
            href="/contact-us"
            className="font-semibold text-[#1853a7] hover:text-[#c2410c] underline underline-offset-4"
          >
            Minta saran gratis dari tim Ladi
          </Link>
        </p>
      </div>
    </section>
  );
}
