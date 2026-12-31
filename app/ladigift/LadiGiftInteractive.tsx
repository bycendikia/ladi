"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, MessageCircle, ExternalLink, AlertCircle } from "lucide-react";
import {
  ladiGiftPackages,
  greetingStyles,
  formatRupiah,
} from "@/app/lib/ladigift";
import { cn } from "@/app/lib/utils";

export default function LadiGiftInteractive() {
  const [selectedPkgId, setSelectedPkgId] = useState("sentuh-cerita");
  const [form, setForm] = useState({
    greeting_style: "voicenote",
    quantity: 1,
    customer_name: "",
    customer_phone: "",
    delivery: "cod_bogor",
    address: "",
    photo_link: "",
    message_text: "",
    payment_method: "QRIS",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderResult, setOrderResult] = useState<{
    order_number: string;
    redirect_url: string;
    wa_url: string;
    total: number;
  } | null>(null);

  const selectedPkg =
    ladiGiftPackages.find((p) => p.id === selectedPkgId) || ladiGiftPackages[0];
  const selectedGreeting =
    greetingStyles.find((g) => g.id === form.greeting_style) ||
    greetingStyles[0];

  const isOutOfTown = form.delivery === "luar_kota";
  const effectiveQty = Math.max(1, Number(form.quantity) || 1);
  const totalPrice = selectedPkg.price * effectiveQty;
  const qtyBelowMinimum = isOutOfTown && effectiveQty < 3;

  const choosePackage = (id: string) => {
    setSelectedPkgId(id);
    const el = document.getElementById("pesan-ladigift");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (qtyBelowMinimum) {
      setError(
        "Pengiriman luar kota minimal pembelian 3 pcs (boleh mix paket). Naikkan jumlah atau tulis di catatan."
      );
      return;
    }

    setSubmitting(true);

    const deliveryLabel =
      form.delivery === "cod_bogor"
        ? "COD Bogor & sekitarnya"
        : form.delivery === "instan_bogor"
        ? "Kurir Instan (Bogor)"
        : "Luar Kota (bubble wrap + mailer/box)";

    const details = [
      `Produk: LadiGift - ${selectedPkg.name} (${selectedPkg.priceLabel} x ${effectiveQty} = ${formatRupiah(totalPrice)})`,
      `Tipe Halaman Ucapan: ${selectedGreeting.name} (${selectedGreeting.label})`,
      `Pengiriman: ${deliveryLabel}`,
      `Alamat: ${form.address || "-"}`,
      `Link Foto (Drive): ${form.photo_link || "Akan dikirim via WA"}`,
      `Ucapan Utama: ${form.message_text || "Akan dikirim via WA"}`,
      `Catatan: ${form.notes || "-"}`,
    ];

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          package_slug: `ladigift-${selectedPkg.id}`,
          package_name: `LadiGift ${selectedPkg.name} x${effectiveQty}`,
          package_price: totalPrice,
          customer_name: form.customer_name,
          customer_phone: form.customer_phone,
          business_name: `LadiGift PO (${effectiveQty} pcs, ${deliveryLabel})`,
          business_category: "LadiGift Keychain",
          payment_method: form.payment_method,
          order_type: "paketan",
          template_name: selectedGreeting.name,
          template_url: `https://layanandigital.id${selectedGreeting.demoPath}`,
          notes: details.join("\n"),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Gagal menyimpan pesanan.");
      }

      const waText = encodeURIComponent(
        `Halo Ladi, saya baru pre-order LadiGift!\n\nNo. Order: ${data.order_number}\nPaket: ${selectedPkg.name} (${selectedPkg.priceLabel}) x ${effectiveQty}\nTotal: ${formatRupiah(totalPrice)}\nHalaman Ucapan: ${selectedGreeting.name}\nNama: ${form.customer_name}\nPengiriman: ${deliveryLabel}\nAlamat: ${form.address || "-"}\nLink Foto: ${form.photo_link || "Saya kirim via chat ini"}\nUcapan: ${form.message_text || "-"}\nMetode Bayar: ${form.payment_method}\nCatatan: ${form.notes || "-"}\n\nMohon konfirmasi PO (3-5 hari kerja) dan pembayaran.`
      );

      setOrderResult({
        order_number: data.order_number,
        redirect_url: data.redirect_url || `/order/${data.order_number}`,
        wa_url: `https://wa.me/6282112477119?text=${waText}`,
        total: totalPrice,
      });
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kendala saat mengirim pesanan."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 4 Packages Catalog (vinarstvibilkovi.cz minimalist 2-row footer) */}
      <section
        id="paket-ladigift"
        className="py-20 bg-[#fefce8] border-b border-slate-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-300/70 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1853a7]">
                Rangkaian Paket
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
                Pilih ganci sesuai kebutuhan
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-sm">
              Open PO batch awal: kirim foto &amp; ucapan dulu, baru kami proses (3 sampai 5 hari kerja).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ladiGiftPackages.map((pkg) => {
              const isSelected = selectedPkgId === pkg.id;
              const isBlue = pkg.tone === "blue";
              const isYellow = pkg.tone === "yellow";

              return (
                <article
                  key={pkg.id}
                  className={cn(
                    "flex flex-col justify-between border transition-colors",
                    isBlue
                      ? "bg-[#1853a7] text-white border-[#0f3d7d]"
                      : isYellow
                      ? "bg-[#fde68a]/65 text-[#0f172a] border-amber-300"
                      : "bg-[#fff7ed] text-[#0f172a] border-slate-200",
                    isSelected && "ring-2 ring-[#0f172a] ring-offset-2"
                  )}
                >
                  <div className="p-6 space-y-5">
                    {/* Top row: micro tag + NFC dot */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide",
                          isBlue
                            ? "bg-[#0f3d7d] text-white"
                            : isYellow
                            ? "bg-white/80 text-slate-800"
                            : "bg-[#fde047] text-slate-900"
                        )}
                      >
                        {pkg.tag}
                      </span>
                      <span
                        className={cn(
                          "w-2.5 h-2.5 rounded-full",
                          isBlue ? "bg-[#fde047]" : pkg.nfc ? "bg-[#1853a7]" : "bg-[#facc15]"
                        )}
                        title={pkg.nfc ? "Mendukung QR & NFC" : "QR saja"}
                      />
                    </div>

                    {/* Row 1: bold title left + price right */}
                    <div
                      className={cn(
                        "flex items-baseline justify-between gap-2 border-b pb-4",
                        isBlue ? "border-white/20" : "border-slate-900/10"
                      )}
                    >
                      <div>
                        <h3 className="text-lg font-extrabold">{pkg.name}</h3>
                        <p
                          className={cn(
                            "text-xs mt-0.5",
                            isBlue ? "text-blue-100" : "text-slate-700"
                          )}
                        >
                          {pkg.subtitle}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "text-xl font-extrabold whitespace-nowrap",
                          isBlue ? "text-white" : "text-[#0f172a]"
                        )}
                      >
                        {pkg.priceLabel}
                      </span>
                    </div>

                    <ul
                      className={cn(
                        "space-y-2.5 text-sm",
                        isBlue ? "text-blue-50" : "text-slate-800"
                      )}
                    >
                      {pkg.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2.5">
                          <span
                            className={cn(
                              "w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                              isBlue
                                ? "bg-white text-[#1853a7]"
                                : "bg-[#facc15] text-[#0f172a]"
                            )}
                          >
                            <Check className="w-3 h-3" aria-hidden="true" />
                          </span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      type="button"
                      onClick={() => choosePackage(pkg.id)}
                      className={cn(
                        "w-full h-11 rounded-[6px] text-xs font-bold uppercase tracking-wider transition-colors",
                        isBlue
                          ? "bg-white text-[#1853a7] hover:bg-[#fef9c3] hover:text-[#0f172a]"
                          : isSelected
                          ? "bg-[#1853a7] text-white hover:bg-[#0f3d7d]"
                          : "border border-[#0f172a] bg-white text-[#0f172a] hover:bg-[#0f172a] hover:text-white"
                      )}
                    >
                      {isSelected ? "Paket Dipilih" : `Pilih ${pkg.name}`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Self-Service Pre-Order Form */}
      <section
        id="pesan-ladigift"
        className="py-20 bg-white border-b border-slate-200"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1853a7]">
              Form Pre-Order
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Pesan LadiGift Anda
            </h2>
            <p className="text-sm text-slate-600">
              Isi data singkat di bawah. Foto dan ucapan bisa langsung dilampirkan atau dikirim menyusul lewat WhatsApp.
            </p>
          </div>

          {orderResult ? (
            <div className="border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8 space-y-4">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-[#0f172a]">
                    Pre-order berhasil tercatat
                  </h3>
                  <p className="text-sm text-slate-700 mt-1">
                    No. Order:{" "}
                    <span className="font-mono font-bold text-[#1853a7]">
                      {orderResult.order_number}
                    </span>{" "}
                    · Estimasi total {formatRupiah(orderResult.total)}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-600">
                Lanjutkan ke WhatsApp untuk mengirim foto dan konfirmasi DP atau pembayaran agar produksi PO 3 sampai 5 hari kerja bisa langsung dimulai.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={orderResult.wa_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-11 px-5 rounded-[6px] bg-[#1853a7] hover:bg-[#0f3d7d] text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Konfirmasi via WhatsApp</span>
                </a>
                <Link
                  href={orderResult.redirect_url}
                  className="flex-1 h-11 px-5 rounded-[6px] border border-[#0f172a] bg-white hover:bg-slate-50 text-[#0f172a] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Lihat Status Order</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-slate-200 bg-[#fafafa] p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                    Ringkasan pilihan
                  </span>
                  <p className="text-base font-bold text-[#0f172a]">
                    {selectedPkg.name} ({selectedPkg.priceLabel}) x {effectiveQty}
                  </p>
                </div>
                <div className="sm:text-right">
                  <span className="text-xs text-slate-500 block">
                    Estimasi total (belum ongkir)
                  </span>
                  <span className="text-xl font-extrabold text-[#1853a7]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lg-pkg" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Paket Ganci
                  </label>
                  <select
                    id="lg-pkg"
                    value={selectedPkgId}
                    onChange={(e) => setSelectedPkgId(e.target.value)}
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  >
                    {ladiGiftPackages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.priceLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lg-qty" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Jumlah Paket
                  </label>
                  <input
                    id="lg-qty"
                    type="number"
                    min={1}
                    max={100}
                    required
                    value={form.quantity}
                    onChange={(e) =>
                      setForm({ ...form, quantity: Math.max(1, Number(e.target.value) || 1) })
                    }
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  />
                </div>

                <div>
                  <label htmlFor="lg-style" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Tipe Halaman Ucapan
                  </label>
                  <select
                    id="lg-style"
                    value={form.greeting_style}
                    onChange={(e) => setForm({ ...form, greeting_style: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  >
                    {greetingStyles.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.label} - {g.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lg-delivery" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Pengiriman
                  </label>
                  <select
                    id="lg-delivery"
                    value={form.delivery}
                    onChange={(e) => setForm({ ...form, delivery: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  >
                    <option value="cod_bogor">COD Bogor &amp; sekitarnya</option>
                    <option value="instan_bogor">Kurir Instan (Bogor)</option>
                    <option value="luar_kota">Luar Kota (min. 3 pcs, boleh mix)</option>
                  </select>
                </div>
              </div>

              {qtyBelowMinimum && (
                <p className="text-xs text-amber-800 bg-[#fef9c3] border border-amber-300 px-3.5 py-2.5">
                  Pengiriman luar kota minimal pembelian 3 pcs (boleh campur paket) agar ongkir sepadan dan akrilik aman.
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                <div>
                  <label htmlFor="lg-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Nama Lengkap *
                  </label>
                  <input
                    id="lg-name"
                    type="text"
                    required
                    placeholder="Contoh: Raka Pratama"
                    value={form.customer_name}
                    onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  />
                </div>

                <div>
                  <label htmlFor="lg-phone" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <input
                    id="lg-phone"
                    type="tel"
                    required
                    placeholder="0812-3456-7890"
                    value={form.customer_phone}
                    onChange={(e) => setForm({ ...form, customer_phone: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="lg-address" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Lokasi COD / Alamat Kirim
                  </label>
                  <input
                    id="lg-address"
                    type="text"
                    placeholder="Contoh: Area Kota Bogor / alamat lengkap jika kurir"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  />
                </div>

                <div>
                  <label htmlFor="lg-photo" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Link Foto (Google Drive, opsional)
                  </label>
                  <input
                    id="lg-photo"
                    type="url"
                    placeholder="https://drive.google.com/..."
                    value={form.photo_link}
                    onChange={(e) => setForm({ ...form, photo_link: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  />
                </div>

                <div>
                  <label htmlFor="lg-pay" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Pembayaran
                  </label>
                  <select
                    id="lg-pay"
                    value={form.payment_method}
                    onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
                    className="w-full h-11 px-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  >
                    <option value="QRIS">QRIS</option>
                    <option value="TRANSFER_BANK">Transfer Bank</option>
                    <option value="COD">DP / COD (khusus Bogor)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="lg-msg" className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Teks Ucapan Singkat (bisa menyusul via WA)
                  </label>
                  <textarea
                    id="lg-msg"
                    rows={3}
                    placeholder="Tulis ucapan yang ingin ditampilkan saat QR atau NFC dibuka."
                    value={form.message_text}
                    onChange={(e) => setForm({ ...form, message_text: e.target.value })}
                    className="w-full p-3 border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#1853a7]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-12 rounded-[6px] bg-[#1853a7] hover:bg-[#0f3d7d] text-white text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-60"
              >
                {submitting
                  ? "Menyimpan Pre-Order..."
                  : `Buat Pre-Order (${formatRupiah(totalPrice)})`}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
