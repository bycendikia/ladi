"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import { Button, buttonVariants } from "./ui/button";

export default function RequestCallSection() {
  const [form, setForm] = useState({
    name: "",
    businessName: "",
    city: "",
    phone: "",
  });
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Halo Ladi! Saya mau minta Audit Digital Gratis:\n\nNama: ${form.name}\nNama Usaha: ${form.businessName}\nKota: ${form.city || "-"}\nWhatsApp: ${form.phone}`
    );
    const url = `https://wa.me/6282112477119?text=${text}`;
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="konsultasi" className="py-20 md:py-24 bg-[#1853a7] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold uppercase tracking-wider text-orange-200">
              Gratis · 15–20 Menit
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Cek apa yang kurang dari tampilan online usaha Anda.
            </h2>
            <p className="text-blue-100 text-base leading-relaxed">
              Kami periksa 10 titik penting (website, Google Maps, dan alur WhatsApp) lalu kirimkan daftar perbaikannya.
            </p>

            <ul className="space-y-2.5 text-sm text-white pt-1">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-orange-300 shrink-0" aria-hidden="true" />
                <span>Tanpa paksaan beli. Laporan jadi milik Anda.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-orange-300 shrink-0" aria-hidden="true" />
                <span>Hasil dikirim langsung lewat WhatsApp.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-orange-300 shrink-0" aria-hidden="true" />
                <span>Diskusi santai dengan bahasa mudah dimengerti.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 text-[#0f172a] border border-slate-200">
              <h3 className="text-xl font-bold text-[#0f172a]">
                Minta Audit Gratis
              </h3>
              <p className="text-sm text-slate-600 mt-1 mb-5">
                Isi data singkat di bawah, lalu lanjut kirim ke WhatsApp kami.
              </p>

              {waUrl ? (
                <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-base">
                    <Check className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                    <span>Siap dikirim ke WhatsApp</span>
                  </div>
                  <p className="text-sm text-emerald-800">
                    Jika jendela WhatsApp belum terbuka otomatis, tekan tombol di bawah ini.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "default", size: "sm" })}
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Buka WhatsApp</span>
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setWaUrl(null)}
                    >
                      Ubah Data
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="audit-name"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Nama Anda
                    </label>
                    <input
                      id="audit-name"
                      type="text"
                      required
                      placeholder="Contoh: Pak Budi"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="audit-business"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Nama Usaha / Toko
                    </label>
                    <input
                      id="audit-business"
                      type="text"
                      required
                      placeholder="Contoh: Toko Roti Sedap"
                      value={form.businessName}
                      onChange={(e) =>
                        setForm({ ...form, businessName: e.target.value })
                      }
                      className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="audit-city"
                        className="block text-sm font-medium text-slate-800 mb-1"
                      >
                        Kota
                      </label>
                      <input
                        id="audit-city"
                        type="text"
                        placeholder="Contoh: Bogor"
                        value={form.city}
                        onChange={(e) =>
                          setForm({ ...form, city: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="audit-phone"
                        className="block text-sm font-medium text-slate-800 mb-1"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="audit-phone"
                        type="tel"
                        required
                        placeholder="0812-xxxx-xxxx"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Kirim via WhatsApp</span>
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
