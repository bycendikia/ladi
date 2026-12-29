import { Check, X } from "lucide-react";
import { buttonVariants } from "./ui/button";

const comparisons = [
  {
    aspect: "Setelah website jadi",
    other: "Proyek selesai, tidak ada pendampingan.",
    ladi: "Didampingi, dirawat, dan bisa dihubungi saat butuh bantuan.",
  },
  {
    aspect: "Laporan hasil",
    other: "Tidak ada ukuran performa yang jelas.",
    ladi: "Laporan pengunjung dan klik WhatsApp dikirim setiap bulan.",
  },
  {
    aspect: "Bahasa komunikasi",
    other: "Banyak istilah teknis yang membingungkan.",
    ladi: "Dijelaskan dengan bahasa bisnis sehari-hari.",
  },
  {
    aspect: "Kepemilikan aset",
    other: "Sering terkunci di akun vendor.",
    ladi: "Domain, website, dan konten 100% milik Anda.",
  },
];

export default function WhyChooseSection() {
  return (
    <section id="keunggulan" className="py-20 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
            Kenapa Ladi
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
            Bukan sekadar bikin website, kami dampingi usaha Anda.
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-3.5 px-5 font-semibold text-slate-600 w-[26%]">
                  Aspek
                </th>
                <th className="py-3.5 px-5 font-semibold text-slate-600 w-[35%]">
                  Vendor Biasa
                </th>
                <th className="py-3.5 px-5 font-bold text-[#1853a7] w-[39%]">
                  Ladi (Layanan Digital)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {comparisons.map((row) => (
                <tr key={row.aspect} className="bg-white">
                  <td className="py-4 px-5 font-semibold text-slate-900 align-top">
                    {row.aspect}
                  </td>
                  <td className="py-4 px-5 text-slate-600 align-top">
                    <span className="inline-flex items-start gap-2">
                      <X className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.other}</span>
                    </span>
                  </td>
                  <td className="py-4 px-5 text-slate-900 font-medium align-top bg-blue-50/40">
                    <span className="inline-flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{row.ladi}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex justify-end">
          <a
            href="#konsultasi"
            className={buttonVariants({ variant: "default" })}
          >
            Tanya Tim Ladi
          </a>
        </div>
      </div>
    </section>
  );
}
