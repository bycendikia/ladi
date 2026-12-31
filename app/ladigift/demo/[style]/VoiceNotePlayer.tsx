"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

const barHeights = [28, 48, 70, 42, 84, 62, 92, 54, 76, 38, 66, 80, 46, 58, 34, 72, 50, 88, 40, 60];

export default function VoiceNotePlayer({
  label = "Pesan suara contoh (0:12)",
  variant = "light",
}: {
  label?: string;
  variant?: "light" | "blue";
}) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 0;
        }
        return prev + 2;
      });
    }, 240);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [playing]);

  const elapsedSeconds = Math.round((progress / 100) * 12);

  return (
    <div
      className={
        variant === "blue"
          ? "rounded-xl border border-blue-200 bg-[#eff6ff] p-4 space-y-2.5"
          : "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5"
      }
    >
      <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
          <Volume2 className="w-3.5 h-3.5 text-[#1853a7]" aria-hidden="true" />
          <span>{label}</span>
        </span>
        <span className="font-mono text-[11px]">
          0:{String(elapsedSeconds).padStart(2, "0")} / 0:12
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Jeda voice note contoh" : "Putar voice note contoh"}
          className="w-10 h-10 rounded-full bg-[#1853a7] hover:bg-[#0f3d7d] text-white flex items-center justify-center shrink-0 transition-colors"
        >
          {playing ? (
            <Pause className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
          )}
        </button>

        <div className="flex-1 flex items-center gap-[3px] h-8" aria-hidden="true">
          {barHeights.map((h, i) => {
            const pct = (i / barHeights.length) * 100;
            const active = pct <= progress;
            return (
              <span
                key={i}
                className="flex-1 rounded-full transition-colors duration-150"
                style={{
                  height: `${h}%`,
                  backgroundColor: active ? "#1853a7" : "#cbd5e1",
                }}
              />
            );
          })}
        </div>
      </div>

      <p className="text-[11px] text-slate-500">
        Simulasi tampilan pemutar suara. Pada pesanan asli, suara Anda atau musik pilihan diputar langsung di sini.
      </p>
    </div>
  );
}
