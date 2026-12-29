"use client";

import { motion } from "motion/react";

const values = [
  {
    letter: "L",
    name: "Loyalitas",
    desc: "Mitra jangka panjang, bukan vendor sekali jadi yang menghilang setelah proyek selesai.",
  },
  {
    letter: "A",
    name: "Akuntabilitas",
    desc: "Semua hasil diukur dengan angka yang jelas, tanpa istilah teknis yang membingungkan.",
  },
  {
    letter: "D",
    name: "Dedikasi",
    desc: "Setiap website dikerjakan rapi agar usaha Anda tampil meyakinkan di mata pelanggan.",
  },
  {
    letter: "I",
    name: "Inovasi",
    desc: "Memilih fitur yang benar-benar membantu mendatangkan pembeli, bukan sekadar ikut tren.",
  },
];

export default function AboutSection() {
  return (
    <section id="tentang" className="py-24 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c2410c]">
              Tentang Ladi
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-[1.15]">
              Bisnis Kamu, <span className="text-[#1853a7]">Dunia Lihat.</span>
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Banyak usaha bagus di Indonesia sepi pelanggan online karena sulit ditemukan di internet.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              Ladi membantu pemilik usaha menyiapkan website, Google Maps, dan alur kontak WhatsApp tanpa Anda perlu belajar hal teknis.
            </p>
            <div className="pt-2">
              <a
                href="#konsultasi"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1853a7] hover:text-[#c2410c] underline underline-offset-4 transition-colors"
              >
                Konsultasikan usaha Anda secara gratis
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v, idx) => (
              <motion.div
                key={v.letter}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="rounded-2xl bg-[#f8fafc] border border-slate-200/80 p-6 hover:border-[#1853a7]/30 hover:bg-white transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-[#1853a7] text-white flex items-center justify-center font-extrabold text-base mb-4">
                  {v.letter}
                </span>
                <h3 className="text-base font-bold text-slate-900">{v.name}</h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
