import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle } from "lucide-react";
import VoiceNotePlayer from "./VoiceNotePlayer";

const validStyles = ["simple", "voicenote", "spesial"] as const;
type DemoStyle = (typeof validStyles)[number];

interface Props {
  params: Promise<{ style: string }>;
}

export function generateStaticParams() {
  return validStyles.map((style) => ({ style }));
}

export async function generateMetadata({ params }: Props) {
  const { style } = await params;
  const titles: Record<string, string> = {
    simple: "Contoh Ucapan + Foto | LadiGift",
    voicenote: "Contoh Ucapan + Voice Note | LadiGift",
    spesial: "Contoh Edisi Spesial | LadiGift",
  };
  return {
    title: titles[style] || "Contoh Halaman Ucapan | LadiGift",
  };
}

export default async function LadiGiftDemoPage({ params }: Props) {
  const { style } = await params;
  if (!validStyles.includes(style as DemoStyle)) {
    notFound();
  }

  const replyUrl =
    "https://wa.me/6282112477119?text=Halo%20Ladi%2C%20saya%20mau%20pesan%20LadiGift%20dengan%20halaman%20ucapan%20seperti%20demo%20ini.";

  // Tipe 3: Edisi Spesial (Editorial white + Ladi blue + soft yellow)
  if (style === "spesial") {
    return (
      <div className="min-h-screen bg-[#fefce8] text-[#0f172a] py-8 px-4">
        <div className="max-w-md mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <Link
              href="/ladigift#tipe-ucapan"
              className="inline-flex items-center gap-1 font-medium hover:text-[#1853a7]"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kembali ke LadiGift</span>
            </Link>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#1853a7] font-semibold">
              Demo Tipe 3
            </span>
          </div>

          <article className="bg-white border border-slate-200 overflow-hidden">
            <div className="bg-[#1853a7] text-white px-6 py-5 space-y-1">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#fef08a] font-semibold">
                Pesan Spesial Untukmu
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight">
                Untuk Keluarga Tersayang
              </h1>
            </div>

            <div className="relative aspect-[4/5] w-full bg-slate-100 border-b border-slate-200">
              <Image
                src="/images/ladigift/insert-front.jpg"
                alt="Foto kenangan keluarga"
                fill
                className="object-cover"
                sizes="420px"
                priority
              />
            </div>

            <div className="p-6 space-y-5">
              <blockquote className="border-l-2 border-[#facc15] pl-4 text-base font-medium text-slate-900 leading-relaxed">
                Terima kasih sudah selalu ada di setiap langkah kecil dan besar sepanjang tahun ini.
              </blockquote>

              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <p>
                  Foto ini selalu jadi pengingat betapa ramainya hari-hari kita bersama. Semoga ke depan kita tetap sehat, sering kumpul, dan punya banyak cerita baru.
                </p>
                <p>
                  Kapan pun kangen, cukup scan atau tempel ganci ini ke HP untuk membuka pesan ini lagi.
                </p>
              </div>

              <VoiceNotePlayer
                label="Voice note keluarga (0:12)"
                variant="blue"
              />

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                <div className="text-xs text-slate-600">
                  Dari <strong className="text-slate-900">Pengirim Contoh</strong>
                </div>
                <a
                  href={replyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-[#1853a7] hover:bg-[#0f3d7d] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Balas via WA</span>
                </a>
              </div>
            </div>
          </article>

          <p className="text-center text-[11px] text-slate-500">
            Dibuat dengan LadiGift · ladi.works
          </p>
        </div>
      </div>
    );
  }

  // Tipe 1 (simple) & Tipe 2 (voicenote)
  const hasVoiceNote = style === "voicenote";

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] py-8 px-4">
      <div className="max-w-md mx-auto space-y-5">
        <div className="flex items-center justify-between text-xs text-slate-600">
          <Link
            href="/ladigift#tipe-ucapan"
            className="inline-flex items-center gap-1 font-medium hover:text-[#1853a7]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Kembali ke LadiGift</span>
          </Link>
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            {hasVoiceNote ? "Demo Tipe 2" : "Demo Tipe 1"}
          </span>
        </div>

        <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="relative aspect-[4/5] w-full bg-slate-100 border-b border-slate-200">
            <Image
              src="/images/ladigift/insert-front.jpg"
              alt="Foto kenangan pada contoh halaman ucapan LadiGift"
              fill
              className="object-cover"
              sizes="420px"
              priority
            />
          </div>

          <div className="p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#1853a7] uppercase tracking-wider">
                Pesan Untukmu
              </p>
              <h1 className="text-2xl font-extrabold text-[#0f172a] mt-1">
                Halo, terima kasih ya
              </h1>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              Selamat atas semua hal baik yang sudah kamu lalui tahun ini. Semoga sehat selalu dan semua rencana baikmu dilancarkan. Simpan ganci ini biar pesan kecil ini tetap bisa kamu buka kapan saja.
            </p>

            {hasVoiceNote && (
              <VoiceNotePlayer label="Putar voice note (0:12)" variant="light" />
            )}

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-600">
                Dari <strong className="text-slate-900">Pengirim Contoh</strong>
              </span>
              <a
                href={replyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Balas WA</span>
              </a>
            </div>
          </div>
        </article>

        <p className="text-center text-[11px] text-slate-500">
          Dibuat dengan LadiGift · ladi.works
        </p>
      </div>
    </div>
  );
}
