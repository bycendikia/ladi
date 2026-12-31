import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ladiGiftPackages } from "@/app/lib/ladigift";

export default function LadiGiftSection() {
  return (
    <section
      id="ladigift"
      className="py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0 bg-[#fafafa] border border-slate-200 overflow-hidden">
              <Image
                src="/images/ladigift/keychain-both-sides.jpg"
                alt="Gantungan kunci akrilik dua sisi LadiGift dengan foto dan scan QR NFC"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 440px"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-[#fefce8] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-800">
              <span className="w-2 h-2 rounded-full bg-[#1853a7]" />
              <span>LadiGift · Kado Fisik &amp; Digital</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
              Gantungan kunci akrilik dengan scan QR &amp; tap NFC
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Foto personal di depan, kode QR dan chip NFC di belakang yang langsung membuka halaman ucapan di browser HP. Mulai dari Rp 9.000 dengan sistem pre-order 3 sampai 5 hari kerja.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs border-t border-b border-slate-200 py-4">
              {ladiGiftPackages.map((pkg) => (
                <div key={pkg.id} className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-slate-900">{pkg.name}</span>
                  <span className="font-bold text-[#1853a7]">{pkg.priceLabel}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/ladigift"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-[6px] bg-[#0f172a] hover:bg-[#1853a7] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Lihat 3D &amp; Pesan LadiGift</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/ladigift/demo/spesial"
                className="inline-flex items-center h-11 px-5 rounded-[6px] border border-[#0f172a] text-[#0f172a] hover:bg-[#fefce8] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Contoh Ucapan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
