"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Package,
  Blocks,
  Layers,
  Store,
  Gift,
  KeyRound,
  Building2,
  Newspaper,
  Calendar,
  ArrowRight,
} from "lucide-react";
import LadiLogo from "./LadiLogo";
import { buttonVariants } from "./ui/button";
import { cn } from "@/app/lib/utils";

const serviceLinks = [
  {
    href: "/produk",
    label: "Web Siap Pakai",
    desc: "Produk jadi siap pakai, termasuk OSISHub",
    icon: Store,
  },
  {
    href: "/dearpage",
    label: "Dear Page (Web Hadiah)",
    desc: "Web ucapan & kado mulai Rp15.000",
    icon: Gift,
  },
  {
    href: "/ladigift",
    label: "LadiGift (Ganci QR & NFC)",
    desc: "Gantungan kunci akrilik mulai Rp 8.000",
    icon: KeyRound,
  },
  {
    href: "/pricing",
    label: "Paket Harga Website",
    desc: "Paket EXIST, RISE, RUN & GUARD siap pakai",
    icon: Package,
  },
  {
    href: "/builder",
    label: "Rakit Web Sendiri",
    desc: "Pilih fitur, tampilan, dan hosting sesuai kebutuhan",
    icon: Blocks,
  },
  {
    href: "/services",
    label: "Semua Layanan (DPS)",
    desc: "Website, Google Maps, dan perawatan rutin",
    icon: Layers,
  },
];

const companyLinks = [
  {
    href: "/about-us",
    label: "Tentang Ladi",
    desc: "Profil dan tim pendamping usaha Anda",
    icon: Building2,
  },
  {
    href: "/blog",
    label: "Wawasan & Artikel",
    desc: "Tips praktis promosi dan website untuk UMKM",
    icon: Newspaper,
  },
  {
    href: "/events",
    label: "Agenda Event",
    desc: "Workshop dan pelatihan bisnis terdekat",
    icon: Calendar,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "company" | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const enterMenu = (name: "services" | "company") => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenMenu(name);
  };

  const leaveMenu = () => {
    closeTimeoutRef.current = setTimeout(() => setOpenMenu(null), 140);
  };

  const isServicesActive =
    pathname.startsWith("/produk") ||
    pathname.startsWith("/dearpage") ||
    pathname.startsWith("/ladigift") ||
    pathname.startsWith("/pricing") ||
    pathname.startsWith("/builder") ||
    pathname.startsWith("/services") ||
    pathname.startsWith("/checkout");

  const isCompanyActive =
    pathname.startsWith("/about-us") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/events");

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "px-3 sm:px-6 pt-3" : "px-0 pt-0"
      )}
    >
      <nav
        aria-label="Navigasi Utama"
        className={cn(
          "mx-auto transition-all duration-300",
          scrolled
            ? "max-w-5xl rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-[0_10px_30px_-10px_rgba(15,23,42,0.14)] px-4 sm:px-6 py-2.5"
            : "w-full bg-[#f8fafc]/85 backdrop-blur-md border-b border-slate-200/60 py-4"
        )}
      >
        <div
          className={cn(
            "mx-auto flex items-center justify-between gap-4",
            !scrolled && "max-w-6xl px-4 sm:px-6 lg:px-8"
          )}
        >
          <Link href="/" className="flex items-center shrink-0">
            <LadiLogo />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            <Link
              href="/"
              className={cn(
                "text-sm font-medium transition-colors whitespace-nowrap py-1",
                pathname === "/"
                  ? "text-[#1853a7] font-semibold"
                  : "text-slate-600 hover:text-[#0f172a]"
              )}
            >
              Beranda
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => enterMenu("services")}
              onMouseLeave={leaveMenu}
            >
              <button
                type="button"
                aria-expanded={openMenu === "services"}
                onClick={() =>
                  setOpenMenu(openMenu === "services" ? null : "services")
                }
                className={cn(
                  "text-sm font-medium transition-colors inline-flex items-center gap-1 whitespace-nowrap py-1",
                  isServicesActive
                    ? "text-[#1853a7] font-semibold"
                    : "text-slate-600 hover:text-[#0f172a]"
                )}
              >
                <span>Layanan &amp; Harga</span>
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 text-slate-400 transition-transform duration-150",
                    openMenu === "services" && "rotate-180 text-[#1853a7]"
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openMenu === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute top-full left-0 w-72 pt-3 z-50"
                  >
                    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-2 space-y-0.5">
                      {serviceLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-8 h-8 rounded-lg bg-[#1853a7]/8 text-[#1853a7] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#1853a7] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div>
                              <div className="text-sm font-semibold text-slate-900 group-hover:text-[#1853a7]">
                                {item.label}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/project"
              className={cn(
                "text-sm font-medium transition-colors whitespace-nowrap py-1",
                pathname === "/project"
                  ? "text-[#1853a7] font-semibold"
                  : "text-slate-600 hover:text-[#0f172a]"
              )}
            >
              Portofolio
            </Link>

            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => enterMenu("company")}
              onMouseLeave={leaveMenu}
            >
              <button
                type="button"
                aria-expanded={openMenu === "company"}
                onClick={() =>
                  setOpenMenu(openMenu === "company" ? null : "company")
                }
                className={cn(
                  "text-sm font-medium transition-colors inline-flex items-center gap-1 whitespace-nowrap py-1",
                  isCompanyActive
                    ? "text-[#1853a7] font-semibold"
                    : "text-slate-600 hover:text-[#0f172a]"
                )}
              >
                <span>Tentang</span>
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 text-slate-400 transition-transform duration-150",
                    openMenu === "company" && "rotate-180 text-[#1853a7]"
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openMenu === "company" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute top-full left-0 w-64 pt-3 z-50"
                  >
                    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-2 space-y-0.5">
                      {companyLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <span className="w-8 h-8 rounded-lg bg-[#1853a7]/8 text-[#1853a7] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#1853a7] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div>
                              <div className="text-sm font-semibold text-slate-900 group-hover:text-[#1853a7]">
                                {item.label}
                              </div>
                              <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact-us"
              className={cn(
                "text-sm font-medium transition-colors whitespace-nowrap py-1",
                pathname === "/contact-us"
                  ? "text-[#1853a7] font-semibold"
                  : "text-slate-600 hover:text-[#0f172a]"
              )}
            >
              Kontak
            </Link>
          </div>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <Link
              href="/cek-pesanan"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "rounded-full text-slate-600 hover:text-[#0f172a]"
              )}
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cek Pesanan</span>
            </Link>

            <Link
              href="/contact-us"
              className={cn(
                buttonVariants({ variant: "primary", size: "sm" }),
                "rounded-full px-4 h-9 gap-1.5"
              )}
            >
              <span>Audit Gratis</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-700 hover:text-[#1853a7] hover:bg-slate-100 transition-colors"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden mx-3 mt-2 rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-xl"
          >
            <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              <Link
                href="/"
                className="flex items-center min-h-[44px] px-3 text-sm font-semibold text-slate-800 hover:text-[#1853a7] rounded-xl hover:bg-slate-50"
              >
                Beranda
              </Link>

              <div>
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="w-full flex items-center justify-between min-h-[44px] px-3 text-sm font-semibold text-slate-800 hover:text-[#1853a7] rounded-xl hover:bg-slate-50"
                >
                  <span>Layanan &amp; Harga</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-slate-400 transition-transform",
                      mobileServicesOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pl-4 py-1 space-y-1 border-l border-slate-200 ml-3">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center min-h-[44px] px-3 text-sm text-slate-700 hover:text-[#1853a7] rounded-xl hover:bg-slate-50"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/project"
                className="flex items-center min-h-[44px] px-3 text-sm font-semibold text-slate-800 hover:text-[#1853a7] rounded-xl hover:bg-slate-50"
              >
                Portofolio
              </Link>

              <div>
                <button
                  type="button"
                  aria-expanded={mobileCompanyOpen}
                  onClick={() => setMobileCompanyOpen((v) => !v)}
                  className="w-full flex items-center justify-between min-h-[44px] px-3 text-sm font-semibold text-slate-800 hover:text-[#1853a7] rounded-xl hover:bg-slate-50"
                >
                  <span>Tentang</span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-slate-400 transition-transform",
                      mobileCompanyOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>
                {mobileCompanyOpen && (
                  <div className="pl-4 py-1 space-y-1 border-l border-slate-200 ml-3">
                    {companyLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center min-h-[44px] px-3 text-sm text-slate-700 hover:text-[#1853a7] rounded-xl hover:bg-slate-50"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact-us"
                className="flex items-center min-h-[44px] px-3 text-sm font-semibold text-slate-800 hover:text-[#1853a7] rounded-xl hover:bg-slate-50"
              >
                Kontak
              </Link>

              <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
                <Link
                  href="/cek-pesanan"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "w-full rounded-full"
                  )}
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span>Cek Status Pesanan</span>
                </Link>
                <Link
                  href="/contact-us"
                  className={cn(
                    buttonVariants({ variant: "primary" }),
                    "w-full rounded-full"
                  )}
                >
                  <span>Audit Usaha Gratis</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
