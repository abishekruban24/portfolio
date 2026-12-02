"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImageIcon, Layers, Maximize2, Smartphone, X } from "lucide-react";
import type { ScreenshotSlotConfig } from "@/config/portfolio";

interface ScreenshotSlotProps {
  slot: ScreenshotSlotConfig;
  priority?: boolean;
  onExpand?: (slot: ScreenshotSlotConfig) => void;
}

export function ScreenshotSlot({
  slot,
  priority = false,
  onExpand,
}: ScreenshotSlotProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isMobilePreview = slot.orientation === "mobile";

  useEffect(() => {
    if (!internalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setInternalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [internalOpen]);

  const handleOpen = () => {
    if (onExpand) {
      onExpand(slot);
    } else {
      setInternalOpen(true);
    }
  };

  if (slot.imageSrc) {
    return (
      <>
        <figure className="glass-panel group min-w-0 overflow-hidden rounded-2xl transition-all duration-300 hover:border-cyan-400/40">
          <button
            type="button"
            onClick={handleOpen}
            aria-label={`Expand screenshot preview: ${slot.title}`}
            className="relative block w-full cursor-zoom-in overflow-hidden bg-[#060911] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400"
          >
            {isMobilePreview ? (
              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#060911] p-4 sm:p-5">
                <div
                  className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -top-12 right-8 h-36 w-36 rounded-full bg-purple-500/15 blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-12 left-8 h-36 w-36 rounded-full bg-cyan-500/15 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative h-full aspect-[390/844] overflow-hidden rounded-[1.25rem] border-2 border-slate-700/90 bg-slate-950 shadow-2xl transition-transform duration-300 group-hover:scale-[1.03]">
                  <Image
                    src={slot.imageSrc}
                    alt={`${slot.title} — ${slot.caption}`}
                    fill
                    priority={priority}
                    sizes="(max-width: 768px) 60vw, 240px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              <div className="relative aspect-[16/10] w-full bg-slate-950">
                <Image
                  src={slot.imageSrc}
                  alt={`${slot.title} — ${slot.caption}`}
                  fill
                  priority={priority}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 720px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04060a]/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>
            )}

            {/* Category & Expand Overlay Pill */}
            <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#04060a]/85 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-200 backdrop-blur-md">
              {isMobilePreview ? (
                <Smartphone className="h-3 w-3 text-purple-300" aria-hidden="true" />
              ) : null}
              <span>{slot.category}</span>
            </div>

            <div className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-[#04060a]/90 px-2.5 py-1.5 font-mono text-[11px] font-medium text-cyan-200 opacity-90 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:border-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Expand</span>
            </div>
          </button>

          <figcaption className="border-t border-slate-800/80 px-5 py-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-sm font-semibold text-slate-100">
                {slot.title}
              </p>
              <span className="hidden shrink-0 font-mono text-[10px] text-slate-500 sm:inline">
                {slot.aspectLabel}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              {slot.caption}
            </p>
          </figcaption>
        </figure>

        {/* Built-in Lightbox Modal when external onExpand is not provided */}
        {internalOpen ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={slot.title}
            onClick={() => setInternalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#070b13] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-800/90 px-5 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                      {slot.category}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {slot.aspectLabel}
                    </span>
                  </div>
                  <h3 className="mt-1 truncate font-display text-base font-bold text-slate-100">
                    {slot.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setInternalOpen(false)}
                  aria-label="Close expanded preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#04060a] p-4 sm:p-6">
                {isMobilePreview ? (
                  <div className="relative h-[70vh] max-h-[680px] aspect-[390/844] overflow-hidden rounded-[1.75rem] border-2 border-slate-700 shadow-2xl">
                    <Image
                      src={slot.imageSrc}
                      alt={`${slot.title} — ${slot.caption}`}
                      fill
                      sizes="390px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-2xl">
                    <Image
                      src={slot.imageSrc}
                      alt={`${slot.title} — ${slot.caption}`}
                      fill
                      sizes="(max-width: 1024px) 95vw, 1024px"
                      className="object-contain object-top"
                    />
                  </div>
                )}
              </div>

              <div className="border-t border-slate-800/80 bg-[#070b13] px-5 py-3 text-xs text-slate-300">
                {slot.caption}
              </div>
            </div>
          </div>
        ) : null}
      </>
    );
  }

  return (
    <figure className="glass-panel group min-w-0 overflow-hidden rounded-2xl">
      <div className="relative min-h-[230px] w-full overflow-hidden bg-[#060911] p-3.5 sm:aspect-[16/10] sm:p-5">
        <div
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-45"
          aria-hidden="true"
        />
        <div className="relative flex h-full min-w-0 flex-col items-center justify-center rounded-xl border border-slate-800/90 bg-slate-950/85 p-4 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-sm font-semibold text-slate-200">
            {slot.title}
          </p>
          <div className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-cyan-300/90">
            <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{slot.recommendedPath}</span>
          </div>
        </div>
      </div>

      <figcaption className="border-t border-slate-800/80 px-5 py-4">
        <p className="font-display text-sm font-semibold text-slate-100">
          {slot.title}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">
          {slot.caption}
        </p>
      </figcaption>
    </figure>
  );
}
