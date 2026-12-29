import Link from "next/link";
import { ExternalLink, MessageCircle } from "lucide-react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { Badge } from "../components/ui/badge";
import { buttonVariants } from "../components/ui/button";

export const metadata = {
  title: "Web Siap Pakai | Ladi (Layanan Digital)",
  description:
    "Kumpulan website jadi dari Ladi yang siap dipakai dan dipasang untuk organisasi atau usaha, termasuk OSISHub.",
};

// shortcut: inline catalog, move to DB/API when ready-made products exceed 5 items
const products = [
  {
    id: "osishub",
    category: "Organisasi & Sekolah",
    name: "OSISHub",
    tagline: "Website siap pakai untuk OSIS & kegiatan sekolah",
    description:
      "Sistem website yang sudah jadi dan tinggal disesuaikan dengan identitas sekolah atau kepengurusan OSIS Anda. Bisa dicek langsung lewat demo live sebelum memesan.",
    demoUrl: "https://osishub.layanandigital.id",
    waMessage:
      "Halo Ladi, saya tertarik dengan produk Web Siap Pakai OSISHub (osishub.layanandigital.id). Boleh info harga dan opsi pemasangannya?",
  },
];

export default function ProdukPage() {
  return (
    <>
      <TopBar />
      <Navbar />

      <main className="bg-[#f8fafc] text-[#0f172a]">
        <section className="bg-[#0f172a] text-white py-16 lg:py-20 border-b border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#fa824b]">
              Produk Jadi
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Web Siap Pakai
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Website yang sudah selesai dibuat dan siap disesuaikan untuk sekolah, organisasi, atau usaha Anda. Lihat demonya langsung sebelum membeli.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 gap-6">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2.5 max-w-2xl">
                    <Badge variant="default">{product.category}</Badge>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                      {product.name}
                    </h2>
                    <p className="text-sm font-semibold text-[#1853a7]">
                      {product.tagline}
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {product.description}
                    </p>
                    <p className="text-xs text-slate-600 pt-1">
                      Demo:{" "}
                      <a
                        href={product.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#1853a7] hover:underline"
                      >
                        osishub.layanandigital.id
                      </a>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                    <a
                      href={product.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "primary" })}
                    >
                      <span>Lihat Live Demo</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={`https://wa.me/6282112477119?text=${encodeURIComponent(
                        product.waMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "default" })}
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Tanya Harga &amp; Beli</span>
                    </a>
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
