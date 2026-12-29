"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUp,
  MessageCircle,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/app/lib/utils";

type Mode = "intake" | "chat";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const intakeSteps = [
  { key: "name", question: "Siapa nama Anda?", placeholder: "Contoh: Budi Santoso" },
  { key: "business", question: "Apa nama usaha Anda?", placeholder: "Contoh: Kopi Kenangan Bogor" },
  { key: "need", question: "Apa yang sedang Anda butuhkan?", placeholder: "Contoh: Website + rapikan Google Maps" },
  { key: "phone", question: "Nomor WhatsApp yang bisa dihubungi?", placeholder: "Contoh: 0812-3456-7890" },
] as const;

type IntakeKey = (typeof intakeSteps)[number]["key"];

const quickPrompts = [
  "Apa saja paket harganya?",
  "Bisa bantu daftar Google Maps?",
  "Bagaimana proses pengerjaannya?",
];

export default function LadiAssistant() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("intake");

  // Step-by-step intake state
  const [stepIdx, setStepIdx] = useState(0);
  const [intakeInput, setIntakeInput] = useState("");
  const [intakeData, setIntakeData] = useState<Record<IntakeKey, string>>({
    name: "",
    business: "",
    need: "",
    phone: "",
  });
  const intakeDone = stepIdx >= intakeSteps.length;

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Halo! Saya asisten digital Ladi. Mau tanya seputar website, Google Maps, atau paket harga?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("keydown", onKeyDown);
    }
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open && mode === "chat") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, mode]);

  const handleIntakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = intakeInput.trim();
    if (!val || intakeDone) return;
    const key = intakeSteps[stepIdx].key;
    setIntakeData((prev) => ({ ...prev, [key]: val }));
    setIntakeInput("");
    setStepIdx((prev) => prev + 1);
  };

  const resetIntake = () => {
    setStepIdx(0);
    setIntakeInput("");
    setIntakeData({ name: "", business: "", need: "", phone: "" });
  };

  const buildWaUrl = () => {
    const text = [
      `Halo Ladi, saya ${intakeData.name} dari usaha *${intakeData.business}*.`,
      `Kebutuhan: ${intakeData.need}`,
      `No. WhatsApp: ${intakeData.phone}`,
    ].join("\n");
    return `https://wa.me/6282112477119?text=${encodeURIComponent(text)}`;
  };

  const sendChat = async (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text || loading) return;
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setChatInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            "Maaf, ada kendala sementara. Silakan chat langsung via WhatsApp di +62 821-1247-7119.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Koneksi terputus sementara. Anda bisa langsung chat tim kami di WhatsApp +62 821-1247-7119.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Orb Trigger (bottom-left) */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka Asisten Ladi"
        className="fixed bottom-5 left-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 pl-1.5 pr-4 py-1.5 shadow-[0_12px_30px_-10px_rgba(24,83,167,0.3)] hover:shadow-[0_16px_34px_-10px_rgba(24,83,167,0.42)] transition-all"
      >
        <span className="ladi-orb w-9 h-9 rounded-full block shrink-0 transition-transform duration-300 group-hover:scale-105" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-semibold text-slate-800">
          Tanya Ladi
        </span>
      </button>

      {/* Modal Assistant (Yamama-inspired) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/35 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Ladi Asisten Digital"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-[28px] bg-[#f8fafc] bg-ladi-grid border border-slate-200/90 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-white/75 backdrop-blur-sm border-b border-slate-200/70">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="ladi-orb w-9 h-9 rounded-full shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#0f172a] truncate">
                      Ladi · Asisten Digital
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                      <span>Siap membantu</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setMode((m) => (m === "intake" ? "chat" : "intake"))}
                    className={cn(
                      "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold border transition-colors",
                      mode === "chat"
                        ? "bg-[#1853a7] text-white border-[#1853a7]"
                        : "bg-[#1853a7]/8 text-[#1853a7] border-[#1853a7]/20 hover:bg-[#1853a7]/15"
                    )}
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{mode === "intake" ? "Tanya tentang Ladi" : "Kirim Permintaan"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Tutup asisten"
                    className="w-9 h-9 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 sm:p-7 overflow-y-auto flex-1">
                {mode === "intake" ? (
                  <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-[0_18px_45px_-28px_rgba(15,23,42,0.2)] p-6 sm:p-8 space-y-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="ladi-orb w-12 h-12 rounded-full block shrink-0" aria-hidden="true" />
                      {stepIdx > 0 && (
                        <button
                          type="button"
                          onClick={resetIntake}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#1853a7] transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ulangi</span>
                        </button>
                      )}
                    </div>

                    <div className="space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1853a7]">
                        Siap Membantu
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
                        Halo, saya Ladi
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed max-w-lg">
                        Ceritakan kebutuhan usaha Anda di sini. Saya kumpulkan
                        detailnya langkah demi langkah, lalu arahkan langsung ke
                        tim kami.
                      </p>
                    </div>

                    {!intakeDone ? (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="inline-flex items-center px-4 py-2 rounded-2xl border border-slate-200 bg-white text-sm font-medium text-slate-800 shadow-xs">
                            {intakeSteps[stepIdx].question}
                          </span>
                          <span className="text-xs font-medium text-slate-400">
                            Langkah {stepIdx + 1} dari {intakeSteps.length}
                          </span>
                        </div>

                        <form onSubmit={handleIntakeSubmit} className="relative">
                          <input
                            type={intakeSteps[stepIdx].key === "phone" ? "tel" : "text"}
                            value={intakeInput}
                            onChange={(e) => setIntakeInput(e.target.value)}
                            placeholder={intakeSteps[stepIdx].placeholder}
                            autoFocus
                            className="w-full h-14 pl-5 pr-14 rounded-full border border-slate-200 bg-white text-sm text-[#0f172a] placeholder:text-slate-400 shadow-xs focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/15"
                          />
                          <button
                            type="submit"
                            aria-label="Lanjut"
                            disabled={!intakeInput.trim()}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1853a7] hover:bg-[#0f3d7d] disabled:bg-[#1853a7]/35 text-white flex items-center justify-center transition-colors"
                          >
                            <ArrowUp className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </form>
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-[#f8fafc] border border-slate-200 p-5 space-y-4">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#0f172a]">
                          <Sparkles className="w-4 h-4 text-[#1853a7]" aria-hidden="true" />
                          <span>Ringkasan siap dikirim ke tim Ladi</span>
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                          <div>
                            <dt className="text-slate-500">Nama</dt>
                            <dd className="font-semibold text-slate-900 mt-0.5">{intakeData.name}</dd>
                          </div>
                          <div>
                            <dt className="text-slate-500">Usaha</dt>
                            <dd className="font-semibold text-slate-900 mt-0.5">{intakeData.business}</dd>
                          </div>
                          <div>
                            <dt className="text-slate-500">Kebutuhan</dt>
                            <dd className="font-semibold text-slate-900 mt-0.5">{intakeData.need}</dd>
                          </div>
                          <div>
                            <dt className="text-slate-500">WhatsApp</dt>
                            <dd className="font-semibold text-slate-900 mt-0.5">{intakeData.phone}</dd>
                          </div>
                        </dl>
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <a
                            href={buildWaUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#15803d] hover:bg-[#166534] text-white text-xs font-semibold transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Kirim via WhatsApp</span>
                          </a>
                          <button
                            type="button"
                            onClick={resetIntake}
                            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:border-slate-400 transition-colors"
                          >
                            Edit data
                          </button>
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-slate-500 leading-relaxed">
                      Data kontak Anda hanya digunakan untuk tindak lanjut oleh
                      tim Ladi via WhatsApp dan tidak dikirim ke penyedia AI.{" "}
                      <Link
                        href="/contact-us"
                        className="underline underline-offset-2 text-slate-700 hover:text-[#1853a7]"
                        onClick={() => setOpen(false)}
                      >
                        Info Kontak
                      </Link>
                    </p>
                  </div>
                ) : (
                  <div className="rounded-[24px] bg-white border border-slate-200/80 shadow-[0_18px_45px_-28px_rgba(15,23,42,0.2)] p-5 sm:p-6 flex flex-col gap-4 min-h-[380px]">
                    <div className="flex-1 overflow-y-auto space-y-3 max-h-[300px] pr-1">
                      {messages.map((m, i) => (
                        <div
                          key={i}
                          className={cn(
                            "flex",
                            m.role === "user" ? "justify-end" : "justify-start"
                          )}
                        >
                          <div
                            className={cn(
                              "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                              m.role === "user"
                                ? "bg-[#1853a7] text-white rounded-br-sm"
                                : "bg-[#f8fafc] border border-slate-200 text-slate-800 rounded-bl-sm"
                            )}
                          >
                            {m.content}
                          </div>
                        </div>
                      ))}
                      {loading && (
                        <div className="flex justify-start">
                          <div className="rounded-2xl rounded-bl-sm bg-[#f8fafc] border border-slate-200 px-4 py-2.5 text-sm text-slate-500">
                            Mengetik...
                          </div>
                        </div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {quickPrompts.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => sendChat(p)}
                          disabled={loading}
                          className="text-xs font-medium px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#1853a7] hover:text-[#1853a7] transition-colors disabled:opacity-50"
                        >
                          {p}
                        </button>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        sendChat();
                      }}
                      className="relative"
                    >
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Tanya tentang website, Google Maps, atau paket..."
                        className="w-full h-13 pl-5 pr-14 rounded-full border border-slate-200 bg-white text-sm text-[#0f172a] placeholder:text-slate-400 shadow-xs focus:outline-none focus:border-[#1853a7] focus:ring-2 focus:ring-[#1853a7]/15"
                      />
                      <button
                        type="submit"
                        aria-label="Kirim pesan"
                        disabled={!chatInput.trim() || loading}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#1853a7] hover:bg-[#0f3d7d] disabled:bg-[#1853a7]/35 text-white flex items-center justify-center transition-colors"
                      >
                        <ArrowUp className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
