"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

export default function Lightbox({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const open = useMemo(() => openIndex !== null, [openIndex]);
  const active = openIndex === null ? null : images[openIndex];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") {
        setOpenIndex((i) => (i === null ? null : clamp(i + 1, 0, images.length - 1)));
      }
      if (e.key === "ArrowLeft") {
        setOpenIndex((i) => (i === null ? null : clamp(i - 1, 0, images.length - 1)));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            onClick={() => setOpenIndex(idx)}
            className="group relative w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 break-inside-avoid text-left"
          >
            <Image
              alt={`${title} ${idx + 1}`}
              src={src}
              width={1600}
              height={1000}
              className="h-auto w-full object-cover opacity-95 transition duration-500 group-hover:opacity-100"
            />
            <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(500px_circle_at_30%_20%,rgba(255,255,255,0.10),transparent_60%)]" />
          </button>
        ))}
      </div>

      {open && active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpenIndex(null);
          }}
        >
          <div className="relative w-full max-w-5xl">
            <div className="absolute -top-14 right-0 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setOpenIndex((i) => (i === null ? null : clamp(i - 1, 0, images.length - 1)))}
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white hover:bg-white/10"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setOpenIndex((i) => (i === null ? null : clamp(i + 1, 0, images.length - 1)))}
                className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white hover:bg-white/10"
              >
                Next
              </button>
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                className="inline-flex h-10 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-black hover:bg-white/90"
              >
                Close
              </button>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/30">
              <Image
                alt="Lightbox image"
                src={active}
                width={2200}
                height={1400}
                className="h-auto w-full object-contain"
                priority
              />
            </div>
            <div className="mt-3 text-center text-xs text-white/60">
              Tip: use ← → keys, Esc to close
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

