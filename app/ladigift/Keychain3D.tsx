"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { RotateCw } from "lucide-react";
import { cn } from "@/app/lib/utils";

export default function Keychain3D() {
  const [rotY, setRotY] = useState(-16);
  const [rotX, setRotX] = useState(6);
  const [autoSpin, setAutoSpin] = useState(true);
  const draggingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!autoSpin) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    let rafId = 0;
    let angle = -16;
    const tick = () => {
      angle += 0.25;
      setRotY(angle);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoSpin]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setAutoSpin(false);
    draggingRef.current = true;
    lastRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastRef.current.x;
    const dy = e.clientY - lastRef.current.y;
    lastRef.current = { x: e.clientX, y: e.clientY };
    setRotY((prev) => prev + dx * 0.65);
    setRotX((prev) => Math.max(-28, Math.min(28, prev - dy * 0.45)));
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const showFront = () => {
    setAutoSpin(false);
    setRotX(4);
    setRotY(0);
  };

  const showBack = () => {
    setAutoSpin(false);
    setRotX(4);
    setRotY(180);
  };

  const normalizedY = ((rotY % 360) + 360) % 360;
  const isShowingBack = normalizedY > 90 && normalizedY < 270;

  return (
    <div className="flex flex-col items-center gap-6 select-none">
      {/* 3D Interactive Stage */}
      <div
        role="region"
        aria-label="Preview 3D gantungan kunci akrilik LadiGift. Geser untuk memutar."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full max-w-[340px] h-[390px] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
        style={{ perspective: "1200px" }}
      >
        {/* Subtle studio floor shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 w-44 h-5 rounded-full bg-slate-900/10 blur-md"
        />

        {/* Rotating 3D Assembly */}
        <div
          className="relative flex flex-col items-center"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
            transition: draggingRef.current || autoSpin ? "none" : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Metallic Keyring */}
          <div
            aria-hidden="true"
            className="w-16 h-16 rounded-full border-[5px] border-slate-300 shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),0_2px_6px_rgba(15,23,42,0.18)] -mb-3 relative z-10"
            style={{
              background: "transparent",
              transform: "translateZ(2px)",
            }}
          />
          {/* Jump Ring */}
          <div
            aria-hidden="true"
            className="w-4 h-7 rounded-full border-[3.5px] border-slate-400 -mb-2.5 relative z-10"
            style={{ transform: "translateZ(3px)" }}
          />

          {/* Arc Rectangle Acrylic Body (ratio 4 x 5.5) */}
          <div
            className="relative w-[204px] h-[278px]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Acrylic top hanging tab */}
            <div
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-10 h-6 rounded-t-full border border-slate-200 bg-white/80"
              style={{ transform: "translateZ(0px)" }}
            >
              <div className="w-3.5 h-3.5 rounded-full border border-slate-300 bg-[#f8fafc] mx-auto mt-1.5" />
            </div>

            {/* Translucent Edge Layers for genuine 3D thickness */}
            {[-4, -2, 0, 2, 4].map((z) => (
              <div
                key={z}
                aria-hidden="true"
                className="absolute inset-0 rounded-[22px] border border-slate-300/70 bg-white/40"
                style={{ transform: `translateZ(${z}px)` }}
              />
            ))}

            {/* FRONT FACE (Real Photo Insert) */}
            <div
              className="absolute inset-0 rounded-[22px] border border-slate-200 bg-white/95 p-[14px] flex items-center justify-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.9)]"
              style={{
                backfaceVisibility: "hidden",
                transform: "translateZ(6px)",
              }}
            >
              <div className="relative w-full h-full rounded-[10px] overflow-hidden border border-slate-200 bg-slate-100">
                <Image
                  src="/images/ladigift/insert-front.jpg"
                  alt="Sisi depan gantungan kunci akrilik LadiGift dengan foto personal"
                  fill
                  className="object-cover"
                  sizes="180px"
                  draggable={false}
                  priority
                />
                {/* Subtle acrylic light sheen */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(125deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 42%, rgba(255,255,255,0.08) 100%)",
                  }}
                />
              </div>
            </div>

            {/* BACK FACE (Real QR & NFC Cassette Insert) */}
            <div
              className="absolute inset-0 rounded-[22px] border border-slate-200 bg-white/95 p-[14px] flex items-center justify-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.9)]"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg) translateZ(6px)",
              }}
            >
              <div className="relative w-full h-full rounded-[10px] overflow-hidden border border-slate-200 bg-[#faf7f0]">
                <Image
                  src="/images/ladigift/insert-back.jpg"
                  alt="Sisi belakang gantungan kunci akrilik LadiGift dengan kode QR dan NFC"
                  fill
                  className="object-cover"
                  sizes="180px"
                  draggable={false}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(125deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 45%, rgba(255,255,255,0.08) 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Editorial Controls */}
      <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white p-1">
        <button
          type="button"
          onClick={showFront}
          className={cn(
            "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors",
            !autoSpin && !isShowingBack
              ? "bg-[#1853a7] text-white"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          Depan (Foto)
        </button>
        <button
          type="button"
          onClick={() => setAutoSpin((v) => !v)}
          className={cn(
            "inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors",
            autoSpin
              ? "bg-[#fef08a] text-slate-900"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          <RotateCw className="w-3 h-3" aria-hidden="true" />
          <span>{autoSpin ? "Putar" : "Putar"}</span>
        </button>
        <button
          type="button"
          onClick={showBack}
          className={cn(
            "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors",
            !autoSpin && isShowingBack
              ? "bg-[#1853a7] text-white"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          Belakang (QR &amp; NFC)
        </button>
      </div>

      <p className="text-[11px] text-slate-500 -mt-3">
        Geser ganci ke kiri atau kanan untuk melihat kedua sisinya
      </p>
    </div>
  );
}
