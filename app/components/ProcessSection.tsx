"use client";

import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";
import { ShieldCheck } from "lucide-react";
import { buttonVariants } from "./ui/button";

const steps = [
  {
    num: "01",
    title: "Audit Gratis (15 Menit)",
    desc: "Kirim nama usaha via WhatsApp. Kami cek 10 titik penting kehadiran digital Anda tanpa biaya.",
  },
  {
    num: "02",
    title: "Rekomendasi yang Pas",
    desc: "Kami jelaskan apa yang perlu diperbaiki dengan bahasa sederhana dan pilihan paket yang sesuai.",
  },
  {
    num: "03",
    title: "Pengerjaan Terpantau",
    desc: "Tim Ladi membangun website dan menyiapkan Google Maps Anda dengan update berkala.",
  },
  {
    num: "04",
    title: "Tayang & Laporan Bulanan",
    desc: "Website siap dipakai. Kami pandu penggunaannya dan kirim laporan angka tiap bulan.",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasAnimatedRef.current) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const items = section.querySelectorAll("[data-process-step]");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;

          if (lineRef.current) {
            animate(lineRef.current, {
              scaleX: [0, 1],
              duration: 750,
              ease: "outQuart",
            });
          }

          animate(items, {
            opacity: [0, 1],
            y: [16, 0],
            duration: 500,
            delay: stagger(90),
            ease: "outCubic",
          });

          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="metodologi"
      className="py-24 md:py-28 bg-white bg-ladi-dots"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c2410c]">
            Cara Kerja
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
            Empat langkah sederhana
          </h2>
          <p className="text-slate-600 text-base mt-3">
            Semua tahap teknis dikerjakan tim Ladi. Anda tinggal pantau progresnya.
          </p>
        </div>

        <div className="relative">
          <div
            ref={lineRef}
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-[#1853a7]/25 origin-left"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
            {steps.map((step) => (
              <li
                key={step.num}
                data-process-step
                className="rounded-2xl bg-white border border-slate-200/90 p-6 flex flex-col items-start lg:items-center lg:text-center shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)]"
              >
                <span className="w-11 h-11 rounded-full bg-[#1853a7] text-white flex items-center justify-center font-bold text-sm mb-4">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 p-6 sm:p-8 rounded-[28px] bg-[#0f172a] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-lg">
          <div className="flex items-start gap-3.5">
            <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck
                className="w-5 h-5 text-[#fa824b]"
                aria-hidden="true"
              />
            </span>
            <div>
              <div className="text-base font-bold text-white">
                DP 50% &amp; demo sebelum tayang
              </div>
              <p className="text-sm text-slate-300 mt-0.5">
                Anda bisa melihat hasil jadinya terlebih dahulu sebelum pelunasan.
              </p>
            </div>
          </div>

          <a
            href="#konsultasi"
            className={`${buttonVariants({ variant: "default", size: "default" })} rounded-full px-6 shrink-0`}
          >
            Mulai Audit Gratis
          </a>
        </div>
      </div>
    </section>
  );
}
