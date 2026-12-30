import Link from "next/link";
import { ArrowRight, ExternalLink, Gift } from "lucide-react";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";

const demoLinks = [
  { name: "3D Snow Globe", url: "https://year-end-globe.vercel.app" },
  { name: "Ladi Rewind Story", url: "https://ladi-rewind-2027.vercel.app" },
  { name: "Dear Page World", url: "https://dear-page-world.vercel.app" },
];

export default function DearPageSection() {
  return (
    <section
      id="dearpage"
      className="py-16 md:py-20 bg-[#f8fafc] border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Web Hadiah</Badge>
              <Badge variant="default">Mulai Rp15.000</Badge>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
              Dear Page: kirim ucapan lewat halaman web pribadi
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Bukan proyek bisnis besar. Ini halaman web kado mini untuk ulang tahun, anniversary, wisuda, atau kilas balik 2027. Tersedia paket Personal (Rp15.000), Soulmate (Rp49.000), dan Family (Rp99.000).
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/dearpage"
                className={buttonVariants({ variant: "default" })}
              >
                <Gift className="w-4 h-4" aria-hidden="true" />
                <span>Lihat &amp; Pesan Dear Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/dearpage#demo-tema"
                className={buttonVariants({ variant: "outline" })}
              >
                Coba 3 Demo Tema
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Demo Tema Aktif
            </p>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 overflow-hidden bg-[#f8fafc]">
              {demoLinks.map((demo) => (
                <a
                  key={demo.url}
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3.5 flex items-center justify-between gap-3 text-sm font-semibold text-slate-800 hover:bg-white hover:text-[#1853a7] transition-colors"
                >
                  <span>{demo.name}</span>
                  <ExternalLink
                    className="w-4 h-4 text-slate-400 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
