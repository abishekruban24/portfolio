"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import type { ScreenshotSlotConfig } from "@/config/portfolio";
import { ScreenshotSlot } from "@/components/screenshot-slot";

interface DevHireScreenshotGalleryProps {
  screenshots: ScreenshotSlotConfig[];
}

const FILTERS = ["All", "Candidate", "Recruiter", "Workspace", "Mobile", "Public"] as const;

export function DevHireScreenshotGallery({
  screenshots,
}: DevHireScreenshotGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof FILTERS)[number]>("All");
  const [expandedSlotId, setExpandedSlotId] = useState<string | null>(null);

  const filteredScreenshots =
    selectedCategory === "All"
      ? screenshots
      : screenshots.filter((s) => s.category === selectedCategory);

  const activeIndex = expandedSlotId
    ? screenshots.findIndex((s) => s.id === expandedSlotId)
    : -1;
  const activeSlot = activeIndex >= 0 ? screenshots[activeIndex] : null;

  const showNext = useCallback(() => {
    if (activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % screenshots.length;
    setExpandedSlotId(screenshots[nextIdx].id);
  }, [activeIndex, screenshots]);

  const showPrev = useCallback(() => {
    if (activeIndex < 0) return;
    const prevIdx = (activeIndex - 1 + screenshots.length) % screenshots.length;
    setExpandedSlotId(screenshots[prevIdx].id);
  }, [activeIndex, screenshots]);

  useEffect(() => {
    if (!activeSlot) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpandedSlotId(null);
      } else if (event.key === "ArrowRight") {
        showNext();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSlot, showNext, showPrev]);

  return (
    <div>
      {/* Interactive Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter DevHire screenshots by view category"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((cat) => {
            const count =
              cat === "All"
                ? screenshots.length
                : screenshots.filter((s) => s.category === cat).length;
            if (count === 0) return null;
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  isSelected
                    ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200 shadow-sm shadow-cyan-500/10"
                    : "border-slate-800 bg-slate-900/75 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                }`}
              >
                <span>{cat}</span>
                <span className="rounded bg-slate-950/70 px-1.5 py-0.5 text-[10px] text-slate-400">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-slate-400">
          Click any interface preview to inspect full screen
        </p>
      </div>

      {/* Responsive Gallery Grid */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {filteredScreenshots.map((slot, index) => (
          <div
            key={slot.id}
            className={
              selectedCategory === "All" && index === 0 ? "md:col-span-2" : ""
            }
          >
            <ScreenshotSlot
              slot={slot}
              priority={index < 2}
              onExpand={(s) => setExpandedSlotId(s.id)}
            />
          </div>
        ))}
      </div>

      {/* Full-Gallery Lightbox Modal */}
      {activeSlot && activeSlot.imageSrc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSlot.title} full preview`}
          onClick={() => setExpandedSlotId(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#070b13] shadow-2xl"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-800/90 px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                    {activeSlot.orientation === "mobile" ? (
                      <Smartphone className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Monitor className="h-3 w-3" aria-hidden="true" />
                    )}
                    {activeSlot.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {activeSlot.aspectLabel}
                  </span>
                  <span className="font-mono text-[11px] text-purple-300">
                    {activeIndex + 1} / {screenshots.length}
                  </span>
                </div>
                <h3 className="mt-1 truncate font-display text-base font-bold text-slate-50 sm:text-lg">
                  {activeSlot.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous screenshot"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next screenshot"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedSlotId(null)}
                  aria-label="Close screenshot preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 transition-colors hover:border-rose-400/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Viewport */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#04060a] p-4 sm:p-6">
              {activeSlot.orientation === "mobile" ? (
                <div className="relative h-[68vh] max-h-[680px] aspect-[390/844] overflow-hidden rounded-[1.75rem] border-2 border-slate-700 shadow-2xl">
                  <Image
                    src={activeSlot.imageSrc}
                    alt={`${activeSlot.title} — ${activeSlot.caption}`}
                    fill
                    sizes="390px"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full max-w-5xl overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-2xl">
                  <Image
                    src={activeSlot.imageSrc}
                    alt={`${activeSlot.title} — ${activeSlot.caption}`}
                    fill
                    sizes="(max-width: 1200px) 95vw, 1100px"
                    className="object-contain object-top"
                  />
                </div>
              )}
            </div>

            {/* Caption & Quick Switch Strip */}
            <div className="border-t border-slate-800/80 bg-[#070b13] px-4 py-3 sm:px-6">
              <p className="text-xs leading-relaxed text-slate-300">
                {activeSlot.caption}
              </p>
              <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
                {screenshots.map((item) => {
                  const isCurrent = item.id === activeSlot.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setExpandedSlotId(item.id)}
                      className={`shrink-0 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        isCurrent
                          ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200"
                          : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                      }`}
                    >
                      {item.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
