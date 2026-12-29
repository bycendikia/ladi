import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import TopBar from "@/app/components/TopBar";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import { Badge } from "@/app/components/ui/badge";
import { buttonVariants } from "@/app/components/ui/button";
import { getReadyMadeProduct, readyMadeProducts } from "@/app/lib/readyMade";
import ReadyMadeOrderForm from "./ReadyMadeOrderForm";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return readyMadeProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getReadyMadeProduct(slug);
  if (!product) {
    return { title: "Produk Tidak Ditemukan | Ladi" };
  }
  return {
    title: `Pesan ${product.name} | Web Siap Pakai Ladi`,
    description: product.description,
  };
}

export default async function ReadyMadeProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getReadyMadeProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <TopBar />
      <Navbar />

      <main className="bg-[#f8fafc] text-[#0f172a]">
        <section className="py-10 sm:py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <Link
              href="/produk"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#1853a7] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Web Siap Pakai</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Product Summary & Preview */}
              <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="relative aspect-[16/10] w-full bg-slate-100 border-b border-slate-200">
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      priority
                    />
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="default">{product.category}</Badge>
                      <Badge variant="success">Siap Dipesan</Badge>
                    </div>

                    <div>
                      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                        {product.name}
                      </h1>
                      <p className="text-sm font-semibold text-[#1853a7] mt-1">
                        {product.tagline}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {product.description}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-slate-100">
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

                    <div className="pt-2">
                      <a
                        href={product.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({
                          variant: "outline",
                          className: "w-full",
                        })}
                      >
                        <span>Buka Live Demo</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Complete Simple Order Form */}
              <div className="lg:col-span-7">
                <ReadyMadeOrderForm product={product} />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
