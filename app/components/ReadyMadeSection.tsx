import Link from "next/link";
import Image from "next/image";
import { Check, ExternalLink, ArrowRight } from "lucide-react";
import { readyMadeProducts } from "@/app/lib/readyMade";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";

export default function ReadyMadeSection() {
  return (
    <section
      id="siap-pakai"
      className="py-20 md:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
              Web Siap Pakai
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
              Produk jadi, tinggal pakai
            </h2>
            <p className="text-slate-600 text-base mt-2 max-w-xl">
              Tidak mau menunggu pembuatan dari nol? Coba live demo produk jadi kami dan pesan langsung untuk organisasi atau usaha Anda.
            </p>
          </div>

          <Link
            href="/produk"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Semua Produk
          </Link>
        </div>

        <div className="space-y-6">
          {readyMadeProducts.map((product) => (
            <article
              key={product.slug}
              className="rounded-2xl border border-slate-200 bg-[#f8fafc] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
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

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="default">{product.category}</Badge>
                    <Badge variant="success">Siap Dipesan</Badge>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                      {product.name}
                    </h3>
                    <p className="text-sm font-semibold text-[#1853a7] mt-1">
                      {product.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {product.description}
                  </p>

                  <ul className="space-y-2 pt-1">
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
      </div>
    </section>
  );
}
