"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  Globe,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { buttonVariants } from "./ui/button";
import { cn } from "@/app/lib/utils";

const nodes = [
  {
    id: "website",
    label: "Website",
    shortDesc: "Tampil rapi di HP dan siap muncul di pencarian Google.",
    stat: "Mobile-first",
    icon: Globe,
    position: "top-6 left-6",
  },
  {
    id: "maps",
    label: "Google Maps",
    shortDesc: "Titik lokasi resmi, jam buka akurat, dan profil bisnis terverifikasi.",
    stat: "Terverifikasi",
    icon: MapPin,
    position: "top-6 right-6",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    shortDesc: "Tombol langsung dari web & Maps ke chat WhatsApp Anda.",
    stat: "1-klik chat",
    icon: MessageCircle,
    position: "bottom-6 left-6",
  },
  {
    id: "report",
    label: "Laporan WA",
    shortDesc: "Ringkasan pengunjung dan klik WA dikirim tiap bulan tanpa ribet.",
    stat: "Tiap bulan",
    icon: BarChart3,
    position: "bottom-6 right-6",
  },
] as const;

export default function HeroSlider() {
  const [activeId, setActiveId] = useState<(typeof nodes)[number]["id"]>("maps");
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  return (
    <section
      id="beranda"
      aria-label="Ringkasan Layanan Ladi"
      className="relative overflow-hidden bg-[#f8fafc] bg-ladi-grid border-b border-slate-200/70"
    >
      {/* Ambient soft radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#1853a7]/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-6%] w-[420px] h-[420px] rounded-full bg-[#fa824b]/[0.08] blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-22 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs text-xs font-semibold text-slate-700">
              <span className="w-2 h-2 rounded-full bg-[#1853a7]" aria-hidden="true" />
              <span>Ladi · Bogor, Depok &amp; Jabodetabek</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0f172a] tracking-[-0.035em] leading-[1.08] text-balance">
              Bisnis Anda mudah{" "}
              <span className="text-[#1853a7]">ditemukan</span> di Google.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
              Kami bangun website, rapikan titik Google Maps, dan sambungkan ke
              WhatsApp—agar pelanggan baru lebih gampang menghubungi usaha Anda.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#konsultasi"
                className={cn(
                  buttonVariants({ variant: "primary", size: "lg" }),
                  "rounded-full px-6 shadow-sm"
                )}
              >
                <span>Minta Audit Gratis</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#layanan"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full px-6 bg-white/90"
                )}
              >
                Lihat Paket Harga
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#1853a7]" aria-hidden="true" />
                DP 50%, demo sebelum tayang
              </span>
              <span className="text-slate-300" aria-hidden="true">
                •
              </span>
              <span>Tidak perlu paham teknis</span>
            </div>
          </div>

          {/* Right Interactive System Schematic (Yamama-inspired, adapted for Ladi) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] bg-white/90 backdrop-blur-sm border border-slate-200/90 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.18)] p-6 sm:p-8">
              {/* Subtle corner crop marks */}
              <span aria-hidden="true" className="absolute top-3.5 left-3.5 w-3 h-3 border-t border-l border-slate-300 rounded-tl-sm" />
              <span aria-hidden="true" className="absolute top-3.5 right-3.5 w-3 h-3 border-t border-r border-slate-300 rounded-tr-sm" />
              <span aria-hidden="true" className="absolute bottom-3.5 left-3.5 w-3 h-3 border-b border-l border-slate-300 rounded-bl-sm" />
              <span aria-hidden="true" className="absolute bottom-3.5 right-3.5 w-3 h-3 border-b border-r border-slate-300 rounded-br-sm" />

              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Satu Sistem Terhubung
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 rounded-full px-2.5 py-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Klik komponen
                </span>
              </div>

              {/* Schematic Stage */}
              <div className="relative rounded-2xl bg-[#f8fafc] border border-slate-200/70 bg-ladi-dots p-5 sm:p-7">
                {/* Decorative connector lines */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 220"
                  className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full"
                  preserveAspectRatio="none"
                >
                  <line
                    x1="96"
                    y1="56"
                    x2="200"
                    y2="110"
                    stroke={activeId === "website" ? "#1853a7" : "#cbd5e1"}
                    strokeWidth={activeId === "website" ? "2" : "1.5"}
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="304"
                    y1="56"
                    x2="200"
                    y2="110"
                    stroke={activeId === "maps" ? "#1853a7" : "#cbd5e1"}
                    strokeWidth={activeId === "maps" ? "2" : "1.5"}
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="96"
                    y1="164"
                    x2="200"
                    y2="110"
                    stroke={activeId === "whatsapp" ? "#1853a7" : "#cbd5e1"}
                    strokeWidth={activeId === "whatsapp" ? "2" : "1.5"}
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="304"
                    y1="164"
                    x2="200"
                    y2="110"
                    stroke={activeId === "report" ? "#1853a7" : "#cbd5e1"}
                    strokeWidth={activeId === "report" ? "2" : "1.5"}
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* 2x2 Nodes with centered hub */}
                <div className="relative z-10 grid grid-cols-2 gap-4 sm:gap-y-12 sm:gap-x-10">
                  {nodes.map((node) => {
                    const Icon = node.icon;
                    const isActive = activeId === node.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveId(node.id)}
                        aria-pressed={isActive}
                        className={cn(
                          "group text-left rounded-2xl border p-3.5 sm:p-4 transition-all duration-200 flex items-center gap-3",
                          isActive
                            ? "bg-white border-[#1853a7] shadow-[0_12px_28px_-14px_rgba(24,83,167,0.45)] ring-2 ring-[#1853a7]/15"
                            : "bg-white/85 border-slate-200 hover:border-slate-300 hover:bg-white"
                        )}
                      >
                        <span
                          className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                            isActive
                              ? "bg-[#1853a7] text-white"
                              : "bg-slate-100 text-slate-600 group-hover:text-[#1853a7]"
                          )}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-[#0f172a] whitespace-nowrap">
                            {node.label}
                          </div>
                          <div
                            className={cn(
                              "text-[11px] font-medium mt-0.5",
                              isActive ? "text-[#1853a7]" : "text-slate-500"
                            )}
                          >
                            {node.stat}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Center Hub Badge */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-2xl bg-[#0f172a] text-white items-center justify-center shadow-lg border-4 border-white font-extrabold text-sm tracking-tight"
                >
                  Ladi
                </div>
              </div>

              {/* Active Node Description */}
              <div className="mt-5 min-h-[58px] rounded-2xl bg-slate-50 border border-slate-200/70 px-4 py-3 flex items-center gap-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-start gap-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#fa824b] mt-1.5 shrink-0" aria-hidden="true" />
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className="font-bold text-[#0f172a]">
                        {activeNode.label}:
                      </span>{" "}
                      {activeNode.shortDesc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
