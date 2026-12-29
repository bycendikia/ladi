import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Sebelum pakai Ladi, bisnis saya tidak ada di Google sama sekali. Sekarang hampir tiap hari ada yang telepon dari internet mau servis motor.",
    author: "Pak Budi Santoso",
    business: "Bengkel Motor Budi Jaya",
    location: "Bogor, Jawa Barat",
    impact: "140+ telepon masuk tiap bulan",
    businessPhoto: "/images/clients/bengkel-motor.jpg",
    avatar: "/images/avatars/pak-budi.jpg",
    mapsRating: "4.9 (124 ulasan)",
  },
  {
    quote:
      "Yang paling saya suka itu laporan bulanannya lewat WhatsApp. Saya bisa lihat langsung berapa orang yang mencari katering saya.",
    author: "Bu Sari Dewi",
    business: "Katering Sari Rasa",
    location: "Depok, Jawa Barat",
    impact: "Langganan Paket RISE & GUARD",
    businessPhoto: "/images/clients/katering-sari-rasa.jpg",
    avatar: "/images/avatars/bu-sari.jpg",
    mapsRating: "5.0 (88 ulasan)",
  },
  {
    quote:
      "Dulu pernah bikin website ke tempat lain, setelah bayar susah dihubungi. Di Ladi ramah, sabar menjelaskan, dan terus mendampingi klinik kami.",
    author: "drg. Ahmad Fauzi",
    business: "Klinik Gigi Keluarga",
    location: "Bogor, Jawa Barat",
    impact: "Peringkat atas pencarian Google lokal",
    businessPhoto: "/images/clients/klinik-gigi.jpg",
    avatar: "/images/avatars/pak-ahmad.jpg",
    mapsRating: "5.0 (96 ulasan)",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
            Testimoni Klien
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
            Kata pemilik usaha yang sudah bekerja sama
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <article
              key={t.author}
              className="rounded-2xl bg-[#f8fafc] border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-slate-200 border-b border-slate-200">
                  <Image
                    src={t.businessPhoto}
                    alt={`Usaha ${t.business}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label="Rating 5 dari 5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={j}
                          className="w-3.5 h-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span>{t.mapsRating}</span>
                  </div>

                  <blockquote className="text-slate-700 text-sm leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <p className="text-xs font-semibold text-[#1853a7]">
                    {t.impact}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-200 flex items-center gap-3 bg-white">
                <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 bg-slate-200">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    fill
                    className="object-cover"
                    sizes="40px"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 text-sm truncate">
                    {t.author}
                  </div>
                  <div className="text-xs text-slate-600 truncate">
                    {t.business} · {t.location}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
