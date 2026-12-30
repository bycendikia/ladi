"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink, MessageCircle, AlertCircle } from "lucide-react";
import { dearPagePackages, dearPageThemes } from "@/app/lib/dearPage";
import { cn } from "@/app/lib/utils";

const occasionOptions = [
  "Ulang Tahun",
  "Tahun Baru / Kilas Balik 2027",
  "Anniversary",
  "Wisuda / Kelulusan",
  "Apresiasi Teman / Tim / Keluarga",
  "Momen Lainnya",
];

function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

interface DearPageOrderFormProps {
  selectedPackageId?: string;
  onPackageChange?: (id: string) => void;
}

export default function DearPageOrderForm({
  selectedPackageId,
  onPackageChange,
}: DearPageOrderFormProps) {
  const [internalPkgId, setInternalPkgId] = useState("soulmate");
  const activePackageId = selectedPackageId ?? internalPkgId;

  const setPackageId = (id: string) => {
    setInternalPkgId(id);
    onPackageChange?.(id);
  };

  const [form, setForm] = useState({
    theme_id: "snow-globe",
    occasion: "Ulang Tahun",
    recipient_name: "",
    customer_name: "",
    customer_phone: "",
    target_date: "",
    photo_link: "",
    music_request: "",
    message_text: "",
    payment_method: "QRIS",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<{
    order_number: string;
    redirect_url: string;
    wa_url: string;
  } | null>(null);

  const selectedPkg =
    dearPagePackages.find((p) => p.id === activePackageId) || dearPagePackages[0];
  const selectedTheme =
    dearPageThemes.find((t) => t.id === form.theme_id) || dearPageThemes[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const detailLines = [
      `Produk: Dear Page (${selectedPkg.name} - ${selectedPkg.priceLabel})`,
      `Tema: ${selectedTheme.name}`,
      `Acara/Momen: ${form.occasion}`,
      `Nama Penerima: ${form.recipient_name}`,
      `Target Dipakai: ${form.target_date || "-"}`,
      `Link Foto (Drive/Cloud): ${form.photo_link || "Akan dikirim via WA"}`,
      `Request Lagu: ${
        selectedPkg.id === "personal"
          ? "Musik bawaan"
          : form.music_request || "Musik bawaan"
      }`,
      `Pesan / Ucapan: ${form.message_text || "Akan dikirim via WA"}`,
    ];

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          package_slug: `dearpage-${selectedPkg.id}`,
          package_name: `Dear Page ${selectedPkg.name} (${selectedTheme.name})`,
          package_price: selectedPkg.price,
          customer_name: form.customer_name,
          customer_phone: form.customer_phone,
          business_name: `Untuk: ${form.recipient_name} (${form.occasion})`,
          business_category: "Dear Page Gift",
          domain_requested: "",
          payment_method: form.payment_method,
          order_type: "paketan",
          template_name: selectedTheme.name,
          template_url: selectedTheme.url,
          notes: detailLines.join("\n"),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Pesanan belum tersimpan. Coba kirim ulang.");
      }

      const waText = encodeURIComponent(
        `Halo Ladi, saya baru pesan Dear Page!\n\nNo. Order: ${data.order_number}\nPaket: ${selectedPkg.name} (${selectedPkg.priceLabel})\nTema: ${selectedTheme.name}\nMomen: ${form.occasion}\nNama Pengirim: ${form.customer_name}\nUntuk (Penerima): ${form.recipient_name}\nTarget Dipakai: ${form.target_date || "-"}\nLink Foto: ${form.photo_link || "Saya kirim lewat chat ini"}\nRequest Lagu: ${
          selectedPkg.id === "personal" ? "Bawaan" : form.music_request || "Bawaan"
        }\nMetode Bayar: ${form.payment_method}\nPesan Utama: ${form.message_text || "-"}\n\nMohon kirim info pembayaran dan langkah selanjutnya.`
      );

      setOrderResult({
        order_number: data.order_number,
        redirect_url: data.redirect_url || `/order/${data.order_number}`,
        wa_url: `https://wa.me/6282112477119?text=${waText}`,
      });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat menyimpan pesanan."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (orderResult) {
    return (
      <div className="rounded-2xl border-2 border-[#0f172a] bg-white p-6 sm:p-8 shadow-[6px_6px_0_#0f172a] space-y-5">
        <div className="flex items-start gap-3">
          <span className="w-11 h-11 rounded-xl border-2 border-[#0f172a] bg-[#bbf7d0] text-[#0f172a] flex items-center justify-center shrink-0">
            <Check className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xl font-extrabold text-[#0f172a]">
              Pesanan Dear Page sudah tercatat
            </h3>
            <p className="text-sm text-slate-700 mt-1">
              Nomor pesanan:{" "}
              <span className="font-mono font-bold text-[#1853a7]">
                {orderResult.order_number}
              </span>{" "}
              ({selectedPkg.name}, {formatRupiah(selectedPkg.price)})
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          Tim Ladi sudah menerima data pesanan Anda. Lanjut ke WhatsApp untuk mengirim foto (bila belum menaruh link Drive) dan mengonfirmasi pembayaran.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <a
            href={orderResult.wa_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[48px] px-5 rounded-xl border-2 border-[#0f172a] bg-[#fa824b] hover:bg-[#f06e33] text-[#0f172a] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[3px_3px_0_#0f172a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Kirim ke WhatsApp</span>
          </a>
          <Link
            href={orderResult.redirect_url}
            className="flex-1 min-h-[48px] px-5 rounded-xl border-2 border-[#0f172a] bg-white hover:bg-slate-50 text-[#0f172a] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[3px_3px_0_#0f172a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
          >
            <span>Lihat status &amp; invoice</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full h-11 px-3.5 rounded-xl border-2 border-[#0f172a] text-sm bg-white text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#1853a7]";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border-2 border-[#0f172a] bg-white p-6 sm:p-8 shadow-[6px_6px_0_#0f172a] space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b-2 border-[#0f172a]/10">
        <div>
          <h3 className="text-xl font-extrabold text-[#0f172a]">
            Form pemesanan Dear Page
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Pilih paket, tema, dan isi nama penerima. Kami siapkan link aktifnya.
          </p>
        </div>
        <div className="inline-flex sm:flex-col items-baseline sm:items-end gap-2 sm:gap-0 px-3.5 py-2 rounded-xl border-2 border-[#0f172a] bg-[#fef9c3] shrink-0">
          <span className="text-[11px] font-bold uppercase text-slate-700">
            Total
          </span>
          <span className="text-lg font-extrabold text-[#0f172a]">
            {formatRupiah(selectedPkg.price)}
          </span>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border-2 border-red-700 bg-red-50 p-3.5 text-sm font-medium text-red-900"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* 1. Paket */}
      <fieldset className="space-y-3">
        <legend className="text-xs font-extrabold uppercase tracking-wider text-[#1853a7]">
          1. Pilih paket
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {dearPagePackages.map((pkg) => {
            const active = activePackageId === pkg.id;
            return (
              <label
                key={pkg.id}
                className={cn(
                  "flex flex-col justify-between p-4 rounded-xl border-2 transition-all",
                  active
                    ? "border-[#0f172a] bg-[#eff6ff] shadow-[3px_3px_0_#1853a7]"
                    : "border-slate-300 bg-white hover:border-[#0f172a]"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="block text-sm font-extrabold text-[#0f172a]">
                      {pkg.name}
                    </span>
                    <span className="block text-xs text-slate-600 mt-0.5">
                      {pkg.photoLimit}
                    </span>
                  </div>
                  <input
                    type="radio"
                    name="dp_package"
                    value={pkg.id}
                    checked={active}
                    onChange={() => setPackageId(pkg.id)}
                    className="mt-1 accent-[#1853a7] w-4 h-4"
                  />
                </div>
                <span className="text-base font-extrabold text-[#1853a7] mt-3 block">
                  {pkg.priceLabel}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* 2. Tema & Momen */}
      <fieldset className="space-y-4 pt-4 border-t-2 border-[#0f172a]/10">
        <legend className="text-xs font-extrabold uppercase tracking-wider text-[#1853a7] pt-1">
          2. Pilih tema dan momen
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dp-theme" className="block text-sm font-semibold text-[#0f172a] mb-1">
              Tema halaman
            </label>
            <select
              id="dp-theme"
              value={form.theme_id}
              onChange={(e) => setForm({ ...form, theme_id: e.target.value })}
              className={inputClass}
            >
              {dearPageThemes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dp-occasion" className="block text-sm font-semibold text-[#0f172a] mb-1">
              Jenis momen
            </label>
            <select
              id="dp-occasion"
              value={form.occasion}
              onChange={(e) => setForm({ ...form, occasion: e.target.value })}
              className={inputClass}
            >
              {occasionOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      {/* 3. Data Pengirim & Penerima */}
      <fieldset className="space-y-4 pt-4 border-t-2 border-[#0f172a]/10">
        <legend className="text-xs font-extrabold uppercase tracking-wider text-[#1853a7] pt-1">
          3. Data pengirim dan penerima
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dp-sender" className="block text-sm font-semibold text-[#0f172a] mb-1">
              Nama Anda (pengirim) *
            </label>
            <input
              id="dp-sender"
              type="text"
              required
              placeholder="Contoh: Dika"
              value={form.customer_name}
              onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="dp-recipient" className="block text-sm font-semibold text-[#0f172a] mb-1">
              Nama penerima ucapan *
            </label>
            <input
              id="dp-recipient"
              type="text"
              required
              placeholder="Contoh: Rina / Keluarga Besar"
              value={form.recipient_name}
              onChange={(e) => setForm({ ...form, recipient_name: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="dp-phone" className="block text-sm font-semibold text-[#0f172a] mb-1">
              Nomor WhatsApp Anda *
            </label>
            <input
              id="dp-phone"
              type="tel"
              required
              placeholder="0812-3456-7890"
              value={form.customer_phone}
              onChange={(e) => setForm({ ...form, customer_phone: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="dp-date" className="block text-sm font-semibold text-[#0f172a] mb-1">
              Tanggal acara / target jadi
            </label>
            <input
              id="dp-date"
              type="date"
              value={form.target_date}
              onChange={(e) => setForm({ ...form, target_date: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
      </fieldset>

      {/* 4. Konten Foto, Lagu & Ucapan */}
      <fieldset className="space-y-4 pt-4 border-t-2 border-[#0f172a]/10">
        <legend className="text-xs font-extrabold uppercase tracking-wider text-[#1853a7] pt-1">
          4. Konten ucapan (opsional, bisa menyusul di WA)
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dp-photos" className="block text-sm font-semibold text-[#0f172a] mb-1">
              Link folder foto (Google Drive)
            </label>
            <input
              id="dp-photos"
              type="url"
              placeholder="https://drive.google.com/..."
              value={form.photo_link}
              onChange={(e) => setForm({ ...form, photo_link: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="dp-music" className="block text-sm font-semibold text-[#0f172a] mb-1">
              Request lagu latar
            </label>
            <input
              id="dp-music"
              type="text"
              placeholder={
                activePackageId === "personal"
                  ? "Paket Personal memakai musik bawaan"
                  : "Judul lagu atau link YouTube"
              }
              disabled={activePackageId === "personal"}
              value={form.music_request}
              onChange={(e) => setForm({ ...form, music_request: e.target.value })}
              className={cn(inputClass, "disabled:bg-slate-100 disabled:text-slate-500")}
            />
          </div>
        </div>

        <div>
          <label htmlFor="dp-message" className="block text-sm font-semibold text-[#0f172a] mb-1">
            Teks ucapan utama
          </label>
          <textarea
            id="dp-message"
            rows={3}
            placeholder="Tulis pesan ucapan, doa, atau cerita singkat yang ingin ditampilkan."
            value={form.message_text}
            onChange={(e) => setForm({ ...form, message_text: e.target.value })}
            className="w-full p-3.5 rounded-xl border-2 border-[#0f172a] text-sm bg-white text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-[#1853a7]"
          />
        </div>

        <div>
          <label htmlFor="dp-payment" className="block text-sm font-semibold text-[#0f172a] mb-1">
            Metode pembayaran
          </label>
          <select
            id="dp-payment"
            value={form.payment_method}
            onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
            className={inputClass}
          >
            <option value="QRIS">QRIS</option>
            <option value="TRANSFER_BANK">Transfer Bank</option>
            <option value="GOPAY">GoPay / E-Wallet</option>
          </select>
        </div>
      </fieldset>

      <div className="pt-2 space-y-2.5">
        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[50px] px-6 rounded-xl border-2 border-[#0f172a] bg-[#fa824b] hover:bg-[#f06e33] text-[#0f172a] font-extrabold text-base shadow-[4px_4px_0_#0f172a] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-60 transition-all"
        >
          {submitting
            ? "Menyimpan pesanan..."
            : `Pesan ${selectedPkg.name} (${selectedPkg.priceLabel})`}
        </button>
        <p className="text-xs text-slate-600 text-center">
          Penerima cukup membuka link di browser HP atau laptop tanpa menginstal aplikasi.
        </p>
      </div>
    </form>
  );
}
