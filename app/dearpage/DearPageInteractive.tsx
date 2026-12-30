"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { dearPagePackages } from "@/app/lib/dearPage";
import { cn } from "@/app/lib/utils";
import DearPageOrderForm from "./DearPageOrderForm";

const tierStyles: Record<
  string,
  { card: string; header: string; price: string; badge?: string; button: string }
> = {
  personal: {
    card: "bg-white",
    header: "bg-[#eff6ff] text-[#0f172a]",
    price: "text-[#1853a7]",
    button: "bg-white hover:bg-slate-50 text-[#0f172a]",
  },
  soulmate: {
    card: "bg-[#fff7ed]",
    header: "bg-[#1853a7] text-white",
    price: "text-[#0f172a]",
    badge: "Pas untuk berdua",
    button: "bg-[#fa824b] hover:bg-[#f06e33] text-[#0f172a]",
  },
  family: {
    card: "bg-[#fef9c3]",
    header: "bg-[#0f172a] text-white",
    price: "text-[#0f172a]",
    button: "bg-white hover:bg-slate-50 text-[#0f172a]",
  },
};

export default function DearPageInteractive() {
  const [selectedPackageId, setSelectedPackageId] = useState("soulmate");

  const handleChoose = (id: string) => {
    setSelectedPackageId(id);
    const el = document.getElementById("pesan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Pricing Band */}
      <section id="harga" className="py-20 bg-white border-b-2 border-[#0f172a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-block -rotate-1 px-3 py-1 rounded-lg border-2 border-[#0f172a] bg-[#fef9c3] text-[#0f172a] text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#0f172a]">
              Harga Dear Page
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Tiga paket jelas, pilih sesuai{" "}
              <span className="inline-block rotate-1 px-2.5 py-0.5 rounded-xl border-2 border-[#0f172a] bg-[#fa824b] text-[#0f172a] shadow-[3px_3px_0_#0f172a]">
                ceritanya
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {dearPagePackages.map((pkg) => {
              const style = tierStyles[pkg.id] || tierStyles.personal;
              const isSelected = selectedPackageId === pkg.id;

              return (
                <div
                  key={pkg.id}
                  className={cn(
                    "relative rounded-2xl border-2 border-[#0f172a] overflow-hidden flex flex-col justify-between shadow-[5px_5px_0_#0f172a] transition-transform",
                    style.card,
                    isSelected && "ring-2 ring-[#1853a7] ring-offset-2"
                  )}
                >
                  <div>
                    <div
                      className={cn(
                        "px-6 py-5 border-b-2 border-[#0f172a] flex items-center justify-between gap-2",
                        style.header
                      )}
                    >
                      <div>
                        <h3 className="text-xl font-extrabold">{pkg.name}</h3>
                        <p className="text-xs opacity-90 mt-0.5">
                          {pkg.photoLimit}
                        </p>
                      </div>
                      {style.badge && (
                        <span className="rotate-2 px-2.5 py-1 rounded-lg border-2 border-[#0f172a] bg-[#fef9c3] text-[#0f172a] text-[11px] font-extrabold shrink-0">
                          {style.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-5">
                      <div>
                        <div className={cn("text-4xl font-extrabold tracking-tight", style.price)}>
                          {pkg.priceLabel}
                        </div>
                        <p className="text-sm text-slate-700 mt-1.5">
                          {pkg.summary}
                        </p>
                      </div>

                      <ul className="space-y-2.5 pt-4 border-t-2 border-[#0f172a]/10">
                        {pkg.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2.5 text-sm text-[#0f172a]"
                          >
                            <span className="w-5 h-5 rounded-md border border-[#0f172a] bg-white text-[#1853a7] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button
                      type="button"
                      onClick={() => handleChoose(pkg.id)}
                      className={cn(
                        "w-full min-h-[46px] px-5 rounded-xl border-2 border-[#0f172a] font-extrabold text-sm shadow-[3px_3px_0_#0f172a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all",
                        style.button
                      )}
                    >
                      Pilih {pkg.name}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Order Form Band */}
      <section
        id="pesan"
        className="py-20 bg-[#eff6ff] border-b-2 border-[#0f172a]"
        style={{
          backgroundImage: "radial-gradient(rgba(24,83,167,0.14) 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <span className="inline-block rotate-1 px-3 py-1 rounded-lg border-2 border-[#0f172a] bg-white text-[#1853a7] text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0_#0f172a]">
              Cara pemesanan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Siapkan halaman ucapan Anda
            </h2>
            <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto">
              1. Pilih tema dan paket · 2. Kirim foto dan teks ucapan · 3. Tim Ladi mengirim link aktif siap dibagikan.
            </p>
          </div>

          <DearPageOrderForm
            selectedPackageId={selectedPackageId}
            onPackageChange={setSelectedPackageId}
          />
        </div>
      </section>
    </>
  );
}
