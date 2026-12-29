import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";
import { readyMadeProducts } from "../lib/readyMade";

export const metadata = {
  title: "Web Siap Pakai | Ladi (Layanan Digital)",
  description:
    "Kumpulan website jadi dari Ladi yang siap dipakai dan dipasang untuk organisasi atau usaha, termasuk OSISHub.",
};

export default function ProdukPage() {
  return (
    <>
      <TopBar />
      <Navbar />

      <main className="bg-[#f8fafc] text-[#0f172a]">
        <section className="bg-[#0f172a] text-white py-16 lg:py-20 border-b border-slate-800">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#fa824b]">
              Produk Jadi
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Web Siap Pakai
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Website yang sudah selesai dibuat dan siap disesuaikan untuk sekolah, organisasi, atau usaha Anda. Lihat demonya langsung dan pesan online.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="space-y-6">
              {readyMadeProducts.map((product) => (
                <article
                  key={product.slug}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                >
                  <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-slate-100 border-b lg:border-b-0 lg:border-r border-slate-200">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="default">{product.category}</Badge>
                        <Badge variant="success">Siap Dipesan</Badge>
                      </div>

                      <div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                          {product.name}
                        </h2>
                        <p className="text-sm font-semibold text-[#1853a7] mt-1">
                          {product.tagline}
                        </p>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {product.description}
                      </p>

                      <ul className="space-y-2">
                        {product.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <Check
                              className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2.5 pt-4 border-t border-slate-100">
                      <Link
                        href={`/produk/${product.slug}`}
                        className={buttonVariants({
                          variant: "default",
                          className: "flex-1",
                        })}
                      >
                        <span>Pesan Sekarang</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={product.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({
                          variant: "outline",
                          className: "flex-1",
                        })}
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Butuh website yang dibuat khusus dari nol?
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Pilih layanan custom (EXIST, RISE, RUN, atau GUARD) sesuai kebutuhan usaha Anda.
                </p>
              </div>
              <Link
                href="/pricing"
                className={buttonVariants({ variant: "outline" })}
              >
                Lihat Paket Jasa
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
