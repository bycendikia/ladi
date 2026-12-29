import Link from "next/link";
import Image from "next/image";
import { Briefcase, ExternalLink, MapPin, TrendingUp } from "lucide-react";
import { getProjects } from "@/app/lib/storage";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";

export default async function ShowcaseSection() {
  const projects = await getProjects(4);

  return (
    <section id="portofolio" className="py-24 md:py-28 bg-[#f8fafc] bg-ladi-dots">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-14 gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c2410c]">
              Portofolio
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
              Yang sudah kami bangun
            </h2>
            <p className="text-slate-600 text-base mt-2 max-w-xl">
              Contoh website dan ekosistem digital yang aktif digunakan pemilik usaha.
            </p>
          </div>

          <Link
            href="/project"
            className={`${buttonVariants({ variant: "outline", size: "sm" })} rounded-full px-5`}
          >
            Semua Portofolio
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-[28px] border border-slate-200 space-y-3 max-w-lg mx-auto">
            <Briefcase className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
            <h3 className="text-lg font-bold text-slate-800">Portofolio Sedang Diperbarui</h3>
            <p className="text-sm text-slate-600">
              Hubungi kami untuk melihat dokumentasi proyek klien terbaru.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p) => (
              <article
                key={p.id}
                className="corporate-card rounded-[28px] bg-white border border-slate-200/90 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {p.thumb && (
                    <div className="relative aspect-[16/9] w-full bg-slate-100 border-b border-slate-200">
                      <Image
                        src={p.thumb}
                        alt={p.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        loading="lazy"
                        unoptimized={p.thumb.startsWith("data:") || p.thumb.startsWith("http")}
                      />
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="default">{p.client_industry || "UMKM"}</Badge>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        {p.client_location || "Bogor, Jawa Barat"}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[#0f172a] tracking-tight">
                        {p.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#c2410c] mt-0.5">
                        {p.client_name}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {p.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-emerald-800 truncate">
                    <TrendingUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{p.results}</span>
                  </div>

                  {p.website_url && (
                    <a
                      href={p.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 inline-flex items-center gap-1 font-semibold text-[#1853a7] hover:text-[#c2410c] transition-colors"
                      aria-label={`Kunjungi website ${p.client_name}`}
                    >
                      <span>Buka Web</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
