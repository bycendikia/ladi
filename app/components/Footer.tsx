import Link from "next/link";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import LadiLogo from "./LadiLogo";
import { buttonVariants } from "./ui/button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-[#f8fafc] px-3 sm:px-6 pb-4 sm:pb-6 pt-8">
      <footer className="max-w-7xl mx-auto rounded-[28px] sm:rounded-[32px] bg-[#0f172a] text-slate-300 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-4 space-y-4">
            <LadiLogo inverted={true} />
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Ladi (Layanan Digital) membantu pemilik usaha di Indonesia membangun website, tampil di Google Maps, dan memantau hasilnya tiap bulan.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
              Layanan
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/produk" className="hover:text-white transition-colors">
                  Web Siap Pakai
                </Link>
              </li>
              <li>
                <Link href="/dearpage" className="hover:text-white transition-colors">
                  Dear Page (Hadiah)
                </Link>
              </li>
              <li>
                <Link href="/ladigift" className="hover:text-white transition-colors">
                  LadiGift (Ganci QR/NFC)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Paket Harga
                </Link>
              </li>
              <li>
                <Link href="/builder" className="hover:text-white transition-colors">
                  Rakit Web
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Semua Layanan
                </Link>
              </li>
              <li>
                <Link href="/cek-pesanan" className="text-[#fa824b] hover:underline font-medium">
                  Cek Pesanan
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
              Perusahaan
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors">
                  Tentang Ladi
                </Link>
              </li>
              <li>
                <Link href="/project" className="hover:text-white transition-colors">
                  Portofolio
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition-colors">
                  Event
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Artikel
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-white font-semibold text-xs uppercase tracking-wider">
              Kontak
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#fa824b] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Bogor, Depok, dan Jabodetabek (Online)</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#fa824b] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href="https://wa.me/6282112477119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +62 821-1247-7119 (WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#fa824b] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Senin–Jumat 15.30–21.00 WIB · Sabtu 09.00–17.00 WIB</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-[#fa824b] shrink-0 mt-0.5" aria-hidden="true" />
                <span>contact@layanandigital.id</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/contact-us"
                className={buttonVariants({ variant: "default", size: "sm" })}
              >
                Minta Audit Gratis
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400">
          <span>© {currentYear} Ladi (Layanan Digital).</span>
          <Link href="/admin/login" className="hover:text-white transition-colors">
            Portal Admin
          </Link>
        </div>
      </div>
    </footer>
    </div>
  );
}
