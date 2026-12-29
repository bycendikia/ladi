import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import { getEvents, getTeamMembers } from "@/app/lib/storage";
import { Badge } from "./ui/badge";
import { buttonVariants } from "./ui/button";

export default async function TeamAndEvents() {
  const [events, dynamicTeam] = await Promise.all([
    getEvents(3),
    getTeamMembers(false),
  ]);

  const teamMembers =
    dynamicTeam.length > 0
      ? dynamicTeam
      : [
          {
            id: 1,
            name: "Cendikia Prananta Ardian",
            role: "Project Lead & Digital Strategist",
            badge: "CEO of Ladi",
            image: "/images/team/team1.jpg",
            desc: "Memastikan arsitektur website rapi, mudah ditemukan di Google, dan setiap proyek selesai tepat waktu.",
            focus: "Strategi & Kepemimpinan Proyek",
          },
          {
            id: 2,
            name: "Hilmi Haroki Ar Rantisi",
            role: "Content Specialist",
            badge: "Design & Visual",
            image: "/images/team/team2.jpg",
            desc: "Menata teks promosi, visual foto usaha, serta memastikan konten website jelas dan menarik bagi pembeli.",
            focus: "Visual & Konten Promosi",
          },
        ];

  const fallbackEventImages = [
    "/images/events/event1-workshop.jpg",
    "/images/events/event2-briefing.jpg",
    "/images/events/event3-consultation.jpg",
  ];

  return (
    <section
      id="tim-event"
      className="py-20 md:py-24 bg-[#f8fafc] border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Team */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
              Tim Ladi
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
              Orang-orang di balik Ladi
            </h2>
            <p className="text-slate-600 text-base mt-3">
              Didukung talenta PPLG SMK Wikrama Bogor bersama praktisi bisnis yang siap mendampingi digitalisasi usaha Anda.
            </p>
          </div>

          <div
            className={`grid gap-6 ${
              teamMembers.length === 1
                ? "grid-cols-1 max-w-md mx-auto"
                : teamMembers.length === 2
                ? "grid-cols-1 md:grid-cols-2 max-w-3xl mx-auto"
                : "grid-cols-1 md:grid-cols-3"
            }`}
          >
            {teamMembers.map((member) => {
              const memberImg = member.image || "/images/team/team1.jpg";
              return (
                <div
                  key={member.id}
                  className="p-6 rounded-2xl bg-white border border-slate-200 flex flex-col items-center text-center"
                >
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-slate-200">
                    <Image
                      src={memberImg}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                      loading="lazy"
                      unoptimized={
                        memberImg.startsWith("data:") ||
                        memberImg.startsWith("http")
                      }
                    />
                  </div>

                  <Badge variant="default" className="mb-2">
                    {member.badge || "Tim Ladi"}
                  </Badge>

                  <h3 className="text-lg font-bold text-slate-900">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#c2410c] mt-0.5 mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {member.desc}
                  </p>
                  <p className="mt-4 pt-3 w-full border-t border-slate-100 text-xs text-slate-600">
                    Fokus:{" "}
                    <span className="font-semibold text-slate-800">
                      {member.focus || "Digital Specialist"}
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Events */}
        <div className="pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
                Agenda &amp; Workshop
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                Pelatihan &amp; sesi edukasi
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl">
                Belajar langsung seputar Google Maps, website, dan promosi usaha bersama tim Ladi.
              </p>
            </div>

            <Link
              href="/events"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Semua Agenda
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 space-y-2">
              <p className="text-slate-600 text-sm">Belum ada agenda event aktif.</p>
              <Link
                href="/events"
                className="text-sm font-semibold text-[#1853a7] hover:underline"
              >
                Lihat arsip event
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.map((ev, i) => {
                const eventImg =
                  ev.thumb ||
                  fallbackEventImages[i % fallbackEventImages.length];

                return (
                  <article
                    key={ev.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full bg-slate-100 border-b border-slate-200">
                        <Image
                          src={eventImg}
                          alt={ev.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                          loading="lazy"
                          unoptimized={
                            eventImg.startsWith("data:") ||
                            eventImg.startsWith("http")
                          }
                        />
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="default">
                            {ev.tag || "Pelatihan"}
                          </Badge>
                          <Badge variant="success">Terbuka</Badge>
                        </div>

                        <div className="space-y-1 text-xs text-slate-600">
                          <div className="flex items-center gap-1.5 font-medium text-slate-800">
                            <Calendar
                              className="w-3.5 h-3.5 text-[#1853a7] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="truncate">{ev.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin
                              className="w-3.5 h-3.5 text-slate-400 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="truncate">{ev.location}</span>
                          </div>
                        </div>

                        <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
                          <Link
                            href={`/events/${ev.id}`}
                            className="hover:text-[#1853a7] transition-colors"
                          >
                            {ev.title}
                          </Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {ev.short_desc}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        href={`/events/${ev.id}`}
                        className="text-xs font-semibold text-[#1853a7] hover:text-[#c2410c]"
                      >
                        Detail Acara
                      </Link>
                      <a
                        href={
                          ev.btn_link ||
                          `https://wa.me/6282112477119?text=${encodeURIComponent(
                            "Halo Ladi, saya ingin daftar event: " + ev.title
                          )}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({
                          variant: "default",
                          size: "sm",
                        })}
                      >
                        {ev.btn_text || "Daftar"}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
