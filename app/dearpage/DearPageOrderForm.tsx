"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink, MessageCircle, AlertCircle } from "lucide-react";
import { Button, buttonVariants } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";
import { dearPagePackages, dearPageThemes } from "@/app/lib/dearPage";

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

export default function DearPageOrderForm() {
  const [form, setForm] = useState({
    package_id: "personal",
    theme_id: "snow-globe",
    occasion: "Ulang Tahun",
    recipient_name: "",
    customer_name: "",
    customer_phone: "",
    customer_email: "",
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
    dearPagePackages.find((p) => p.id === form.package_id) || dearPagePackages[0];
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
      `Request Lagu: ${form.music_request || "Musik bawaan"}`,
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
          customer_email: form.customer_email,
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
        throw new Error(data.error || "Gagal menyimpan pesanan.");
      }

      const waText = encodeURIComponent(
        `Halo Ladi, saya baru pesan Dear Page!\n\nNo. Order: ${data.order_number}\nPaket: ${selectedPkg.name} (${selectedPkg.priceLabel})\nTema: ${selectedTheme.name}\nMomen: ${form.occasion}\nNama Pengirim: ${form.customer_name}\nUntuk (Penerima): ${form.recipient_name}\nTarget Dipakai: ${form.target_date || "-"}\nLink Foto: ${form.photo_link || "Saya kirim via chat ini"}\nRequest Lagu: ${form.music_request || "Bawaan"}\nMetode Bayar: ${form.payment_method}\nPesan Utama: ${form.message_text || "-"}\n\nMohon info pembayaran dan proses selanjutnya.`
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
          : "Terjadi kendala saat memproses pesanan."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (orderResult) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <Check className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Pesanan Dear Page berhasil dibuat
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Nomor pesanan:{" "}
              <span className="font-mono font-bold text-slate-900">
                {orderResult.order_number}
              </span>{" "}
              ({selectedPkg.name}, {formatRupiah(selectedPkg.price)})
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Pesanan sudah tersimpan di sistem Ladi. Lanjut ke WhatsApp untuk kirim foto (jika belum melampirkan link Drive) dan konfirmasi pembayaran.
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <a
            href={orderResult.wa_url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "default", className: "flex-1" })}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Kirim ke WhatsApp</span>
          </a>
          <Link
            href={orderResult.redirect_url}
            className={buttonVariants({ variant: "outline", className: "flex-1" })}
          >
            <span>Lihat Status &amp; Invoice</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-xl font-bold text-slate-900">
            Form Pesan Dear Page
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Pilih paket dan tema, lalu isi detail penerima. Kami kirim link aktif setelah selesai.
          </p>
        </div>
        <div className="sm:text-right shrink-0">
          <span className="text-xs text-slate-500 block">Total Paket</span>
          <span className="text-xl font-extrabold text-[#1853a7]">
            {formatRupiah(selectedPkg.price)}
          </span>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {/* 1. Paket */}
      <fieldset className="space-y-3">
        <legend className="text-xs font-bold uppercase tracking-wider text-slate-500">
          1. Pilih Paket
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {dearPagePackages.map((pkg) => {
            const active = form.package_id === pkg.id;
            return (
              <label
                key={pkg.id}
                className={cn(
                  "flex flex-col justify-between p-4 rounded-xl border transition-colors",
                  active
                    ? "border-[#1853a7] bg-blue-50/40"
                    : "border-slate-200 hover:border-slate-300"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="block text-sm font-bold text-slate-900">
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
                    onChange={() => setForm({ ...form, package_id: pkg.id })}
                    className="mt-1 accent-[#1853a7]"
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
      <fieldset className="space-y-4 pt-2 border-t border-slate-100">
        <legend className="text-xs font-bold uppercase tracking-wider text-slate-500 pt-2">
          2. Pilih Tema &amp; Momen
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dp-theme" className="block text-sm font-medium text-slate-800 mb-1">
              Tema Halaman
            </label>
            <select
              id="dp-theme"
              value={form.theme_id}
              onChange={(e) => setForm({ ...form, theme_id: e.target.value })}
              className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            >
              {dearPageThemes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dp-occasion" className="block text-sm font-medium text-slate-800 mb-1">
              Jenis Momen
            </label>
            <select
              id="dp-occasion"
              value={form.occasion}
              onChange={(e) => setForm({ ...form, occasion: e.target.value })}
              className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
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
      <fieldset className="space-y-4 pt-2 border-t border-slate-100">
        <legend className="text-xs font-bold uppercase tracking-wider text-slate-500 pt-2">
          3. Data Pengirim &amp; Penerima
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dp-sender" className="block text-sm font-medium text-slate-800 mb-1">
              Nama Anda (Pengirim) *
            </label>
            <input
              id="dp-sender"
              type="text"
              required
              placeholder="Contoh: Dika"
              value={form.customer_name}
              onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>

          <div>
            <label htmlFor="dp-recipient" className="block text-sm font-medium text-slate-800 mb-1">
              Nama Penerima Ucapan *
            </label>
            <input
              id="dp-recipient"
              type="text"
              required
              placeholder="Contoh: Rina / Keluarga Besar"
              value={form.recipient_name}
              onChange={(e) => setForm({ ...form, recipient_name: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>

          <div>
            <label htmlFor="dp-phone" className="block text-sm font-medium text-slate-800 mb-1">
              Nomor WhatsApp Anda *
            </label>
            <input
              id="dp-phone"
              type="tel"
              required
              placeholder="Contoh: 0812-3456-7890"
              value={form.customer_phone}
              onChange={(e) => setForm({ ...form, customer_phone: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>

          <div>
            <label htmlFor="dp-date" className="block text-sm font-medium text-slate-800 mb-1">
              Tanggal Acara / Target Jadi
            </label>
            <input
              id="dp-date"
              type="date"
              value={form.target_date}
              onChange={(e) => setForm({ ...form, target_date: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>
        </div>
      </fieldset>

      {/* 4. Konten Foto, Lagu & Ucapan */}
      <fieldset className="space-y-4 pt-2 border-t border-slate-100">
        <legend className="text-xs font-bold uppercase tracking-wider text-slate-500 pt-2">
          4. Konten Ucapan (Opsional, Bisa Menyusul via WA)
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dp-photos" className="block text-sm font-medium text-slate-800 mb-1">
              Link Folder Foto (Google Drive)
            </label>
            <input
              id="dp-photos"
              type="url"
              placeholder="https://drive.google.com/..."
              value={form.photo_link}
              onChange={(e) => setForm({ ...form, photo_link: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>

          <div>
            <label htmlFor="dp-music" className="block text-sm font-medium text-slate-800 mb-1">
              Request Lagu Latar
            </label>
            <input
              id="dp-music"
              type="text"
              placeholder={
                form.package_id === "personal"
                  ? "Paket Personal memakai musik bawaan"
                  : "Judul lagu / link YouTube"
              }
              disabled={form.package_id === "personal"}
              value={form.music_request}
              onChange={(e) => setForm({ ...form, music_request: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white disabled:bg-slate-50 disabled:text-slate-500 focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>
        </div>

        <div>
          <label htmlFor="dp-message" className="block text-sm font-medium text-slate-800 mb-1">
            Teks Ucapan Utama
          </label>
          <textarea
            id="dp-message"
            rows={3}
            placeholder="Tulis pesan ucapan, doa, atau cerita singkat yang ingin ditampilkan di halaman."
            value={form.message_text}
            onChange={(e) => setForm({ ...form, message_text: e.target.value })}
            className="w-full p-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
          />
        </div>

        <div>
          <label htmlFor="dp-payment" className="block text-sm font-medium text-slate-800 mb-1">
            Metode Pembayaran
          </label>
          <select
            id="dp-payment"
            value={form.payment_method}
            onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
            className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
          >
            <option value="QRIS">QRIS</option>
            <option value="TRANSFER_BANK">Transfer Bank</option>
            <option value="GOPAY">GoPay / E-Wallet</option>
          </select>
        </div>
      </fieldset>

      <div className="pt-2 space-y-2.5">
        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting
            ? "Menyimpan Pesanan..."
            : `Pesan ${selectedPkg.name} (${selectedPkg.priceLabel})`}
        </Button>
        <p className="text-xs text-slate-600 text-center">
          Tidak perlu menginstal aplikasi. Setelah selesai, Anda menerima link aktif siap dibagikan ke penerima.
        </p>
      </div>
    </form>
  );
}
