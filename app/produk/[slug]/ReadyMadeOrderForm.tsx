"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, ExternalLink, AlertCircle } from "lucide-react";
import type { ReadyMadeProduct } from "@/app/lib/readyMade";
import { Button, buttonVariants } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";

interface Props {
  product: ReadyMadeProduct;
}

export default function ReadyMadeOrderForm({ product }: Props) {
  const [form, setForm] = useState({
    customer_name: "",
    role: "",
    customer_phone: "",
    customer_email: "",
    business_name: "",
    city: "",
    delivery_option: product.deliveryOptions[0]?.id || "terima_beres",
    domain_status: "belum_punya",
    domain_requested: "",
    target_date: "",
    payment_method: "QRIS",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<{
    order_number: string;
    redirect_url: string;
    wa_url: string;
  } | null>(null);

  const selectedDelivery =
    product.deliveryOptions.find((o) => o.id === form.delivery_option) ||
    product.deliveryOptions[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const summaryLines = [
      `Produk Siap Pakai: ${product.name}`,
      `Opsi: ${selectedDelivery?.label || form.delivery_option}`,
      `Jabatan/Peran: ${form.role || "-"}`,
      `Kota: ${form.city || "-"}`,
      `Status Domain: ${
        form.domain_status === "sudah_punya"
          ? `Sudah punya (${form.domain_requested || "-"})`
          : "Belum punya / minta bantuan"
      }`,
      `Target Mulai: ${form.target_date || "-"}`,
      `Catatan: ${form.notes || "-"}`,
      `Catatan Harga: Konfirmasi harga final via WhatsApp sebelum bayar.`,
    ];

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          package_slug: `produk-${product.slug}`,
          package_name: `${product.name} (${selectedDelivery?.label || "Siap Pakai"})`,
          customer_name: form.customer_name,
          customer_phone: form.customer_phone,
          customer_email: form.customer_email,
          business_name: form.business_name,
          business_category: product.category,
          domain_requested:
            form.domain_status === "sudah_punya"
              ? form.domain_requested
              : "Belum punya domain",
          domain_choice: form.domain_status,
          payment_method: form.payment_method,
          order_type: "paketan",
          template_name: product.name,
          template_url: product.demoUrl,
          notes: summaryLines.join("\n"),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Gagal mengirim pesanan.");
      }

      const waText = encodeURIComponent(
        `Halo Ladi, saya baru memesan ${product.name}!\n\nNo. Order: ${data.order_number}\nNama: ${form.customer_name} (${form.role || "-"})\nInstansi/Usaha: ${form.business_name}\nKota: ${form.city || "-"}\nOpsi: ${selectedDelivery?.label}\nDomain: ${
          form.domain_status === "sudah_punya"
            ? form.domain_requested || "Sudah punya"
            : "Belum punya"
        }\nTarget Mulai: ${form.target_date || "-"}\nMetode Bayar: ${form.payment_method}\nCatatan: ${form.notes || "-"}\n\nMohon konfirmasi total harga dan langkah selanjutnya.`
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
          : "Terjadi kesalahan saat mengirim pesanan."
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
            <h2 className="text-xl font-bold text-slate-900">
              Pesanan berhasil tercatat
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Nomor pesanan Anda:{" "}
              <span className="font-mono font-bold text-slate-900">
                {orderResult.order_number}
              </span>
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          Data Anda sudah masuk ke sistem Ladi. Klik tombol WhatsApp di bawah untuk mempercepat konfirmasi harga final dan jadwal setup.
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <a
            href={orderResult.wa_url}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "default", className: "flex-1" })}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Konfirmasi via WhatsApp</span>
          </a>
          <Link
            href={orderResult.redirect_url}
            className={buttonVariants({ variant: "outline", className: "flex-1" })}
          >
            <span>Lihat Detail Pesanan</span>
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
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Form Pemesanan {product.name}
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Isi data singkat di bawah agar tim Ladi bisa langsung menyiapkan dan follow up cepat via WhatsApp.
        </p>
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

      {/* 1. Data Pemesan */}
      <fieldset className="space-y-4">
        <legend className="text-xs font-bold uppercase tracking-wider text-slate-500">
          1. Data Pemesan
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ord-name" className="block text-sm font-medium text-slate-800 mb-1">
              Nama Lengkap *
            </label>
            <input
              id="ord-name"
              type="text"
              required
              placeholder="Contoh: Budi Santoso"
              value={form.customer_name}
              onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>

          <div>
            <label htmlFor="ord-role" className="block text-sm font-medium text-slate-800 mb-1">
              Peran / Jabatan
            </label>
            <input
              id="ord-role"
              type="text"
              placeholder="Contoh: Ketua OSIS / Pembina / Pemilik"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>

          <div>
            <label htmlFor="ord-phone" className="block text-sm font-medium text-slate-800 mb-1">
              Nomor WhatsApp Aktif *
            </label>
            <input
              id="ord-phone"
              type="tel"
              required
              placeholder="Contoh: 0812-3456-7890"
              value={form.customer_phone}
              onChange={(e) => setForm({ ...form, customer_phone: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>

          <div>
            <label htmlFor="ord-email" className="block text-sm font-medium text-slate-800 mb-1">
              Email Aktif
            </label>
            <input
              id="ord-email"
              type="email"
              placeholder="contoh@sekolah.sch.id"
              value={form.customer_email}
              onChange={(e) => setForm({ ...form, customer_email: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>
        </div>
      </fieldset>

      {/* 2. Data Sekolah / Organisasi / Usaha */}
      <fieldset className="space-y-4 pt-2 border-t border-slate-100">
        <legend className="text-xs font-bold uppercase tracking-wider text-slate-500 pt-2">
          2. Data Sekolah / Organisasi / Usaha
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ord-biz" className="block text-sm font-medium text-slate-800 mb-1">
              Nama Sekolah / Organisasi / Usaha *
            </label>
            <input
              id="ord-biz"
              type="text"
              required
              placeholder="Contoh: OSIS SMAN 1 Bogor"
              value={form.business_name}
              onChange={(e) => setForm({ ...form, business_name: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>

          <div>
            <label htmlFor="ord-city" className="block text-sm font-medium text-slate-800 mb-1">
              Kota / Kabupaten
            </label>
            <input
              id="ord-city"
              type="text"
              placeholder="Contoh: Bogor"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>
        </div>
      </fieldset>

      {/* 3. Pilihan Pengambilan & Domain */}
      <fieldset className="space-y-4 pt-2 border-t border-slate-100">
        <legend className="text-xs font-bold uppercase tracking-wider text-slate-500 pt-2">
          3. Pilihan Pengambilan &amp; Teknis
        </legend>

        <div className="space-y-2">
          {product.deliveryOptions.map((opt) => {
            const active = form.delivery_option === opt.id;
            return (
              <label
                key={opt.id}
                className={cn(
                  "flex items-start gap-3 p-3.5 rounded-xl border transition-colors",
                  active
                    ? "border-[#1853a7] bg-blue-50/40"
                    : "border-slate-200 hover:border-slate-300"
                )}
              >
                <input
                  type="radio"
                  name="delivery_option"
                  value={opt.id}
                  checked={active}
                  onChange={() => setForm({ ...form, delivery_option: opt.id })}
                  className="mt-1 accent-[#1853a7]"
                />
                <span>
                  <span className="block text-sm font-semibold text-slate-900">
                    {opt.label}
                  </span>
                  <span className="block text-xs text-slate-600 mt-0.5">
                    {opt.desc}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label htmlFor="ord-domain-status" className="block text-sm font-medium text-slate-800 mb-1">
              Status Domain
            </label>
            <select
              id="ord-domain-status"
              value={form.domain_status}
              onChange={(e) => setForm({ ...form, domain_status: e.target.value })}
              className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            >
              <option value="belum_punya">Belum punya (minta bantuan Ladi)</option>
              <option value="sudah_punya">Sudah punya domain sendiri</option>
            </select>
          </div>

          <div>
            <label htmlFor="ord-target" className="block text-sm font-medium text-slate-800 mb-1">
              Target Mulai Dipakai
            </label>
            <input
              id="ord-target"
              type="date"
              value={form.target_date}
              onChange={(e) => setForm({ ...form, target_date: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>
        </div>

        {form.domain_status === "sudah_punya" && (
          <div>
            <label htmlFor="ord-domain-name" className="block text-sm font-medium text-slate-800 mb-1">
              Nama Domain Anda
            </label>
            <input
              id="ord-domain-name"
              type="text"
              placeholder="Contoh: osis.sman1bogor.sch.id"
              value={form.domain_requested}
              onChange={(e) => setForm({ ...form, domain_requested: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
            />
          </div>
        )}

        <div>
          <label htmlFor="ord-payment" className="block text-sm font-medium text-slate-800 mb-1">
            Preferensi Pembayaran
          </label>
          <select
            id="ord-payment"
            value={form.payment_method}
            onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
            className="w-full h-11 px-3 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
          >
            <option value="QRIS">QRIS</option>
            <option value="TRANSFER_BANK">Transfer Bank</option>
            <option value="KONSULTASI">Konfirmasi Dulu via WhatsApp</option>
          </select>
        </div>

        <div>
          <label htmlFor="ord-notes" className="block text-sm font-medium text-slate-800 mb-1">
            Catatan / Kebutuhan Khusus
          </label>
          <textarea
            id="ord-notes"
            rows={3}
            placeholder="Misal: warna tema sekolah, jumlah pengurus, atau fitur tertentu yang ingin disesuaikan."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="w-full p-3.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/20"
          />
        </div>
      </fieldset>

      <div className="pt-2 space-y-2.5">
        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          {submitting ? "Menyimpan Pesanan..." : `Pesan ${product.name} Sekarang`}
        </Button>
        <p className="text-xs text-slate-600 text-center">
          Total harga final &amp; jadwal pemasangan dikonfirmasi tim Ladi lewat WhatsApp sebelum Anda melakukan pembayaran.
        </p>
      </div>
    </form>
  );
}
