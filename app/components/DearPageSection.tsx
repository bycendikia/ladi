import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Gift } from "lucide-react";
import { dearPageThemes } from "@/app/lib/dearPage";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";

export default function DearPageSection() {
  return (
    <section
      id="dearpage"
      className="py-20 md:py-24 bg-[#f8fafc] border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Web Hadiah</Badge>
              <Badge variant="default">Mulai Rp15.000</Badge>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Dear Page: kirim ucapan lewat halaman web pribadi
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Halaman web kado mini untuk ulang tahun, anniversary, wisuda, atau kilas balik 2027. Paket Personal (Rp15.000), Soulmate (Rp49.000), dan Family (Rp99.000).
            </p>
          </div>

          <Link
            href="/dearpage"
            className={buttonVariants({ variant: "default" })}
          >
            <Gift className="w-4 h-4" aria-hidden="true" />
            <span>Pesan Dear Page</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 3 Real Visual Product Previews */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dearPageThemes.map((demo) => (
            <a
              key={demo.id}
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden group hover:border-slate-300 transition-colors flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                <Image
                  src={demo.image}
                  alt={demo.imageAlt}
                  fill
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#1853a7] transition-colors">
                    {demo.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{demo.badge}</p>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-slate-400 group-hover:text-[#1853a7] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
