"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCode2,
  Layers,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/motion-provider";
import { ScreenshotSlot } from "@/components/screenshot-slot";

export function FeaturedDevHire() {
  const { featuredProject } = portfolioConfig;
  const screenshots = featuredProject.screenshots;
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSlot = screenshots[activeIndex] ?? screenshots[0];

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % screenshots.length);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-slate-800/60 py-20 sm:py-24"
    >
      <div id="featured-devhire" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Work"
            heading="Projects engineered for real-world workflows."
            description="Flagship full-stack production deployment paired with backend systems and core web engineering."
          />
        </Reveal>

        {/* Prominent Featured DevHire Showcase */}
        <Reveal delay={0.08} className="mt-10">
          <article className="glass-panel relative overflow-hidden rounded-3xl border border-cyan-400/25 p-6 sm:p-8 lg:p-10">
            <div
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-cyan-500/12 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-purple-500/12 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Left details column */}
              <div className="min-w-0 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/14 px-3 py-1 font-mono text-xs font-medium text-purple-200">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    {featuredProject.badge}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs font-medium text-cyan-200">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    {featuredProject.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                  {featuredProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {featuredProject.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="mt-6">
                  <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                    Verified Technology Stack
                  </p>
                  <ul
                    aria-label="DevHire technology stack"
                    className="mt-2.5 flex flex-wrap gap-2"
                  >
                    {featuredProject.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-cyan-400/20 bg-slate-900/85 px-2.5 py-1 font-mono text-xs text-cyan-200 transition-colors hover:border-cyan-400/45"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Verified Highlights */}
                <div className="mt-7">
                  <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                    Verified Production Capabilities
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {featuredProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-300 hover:to-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                  >
                    Live Demo
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={featuredProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    GitHub Repository
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>

                  <Link
                    href={featuredProject.caseStudyHref}
                    className="group inline-flex items-center gap-2 rounded-xl border border-purple-400/35 bg-purple-500/12 px-4 py-2.5 text-sm font-semibold text-purple-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-300/60 hover:bg-purple-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <FileCode2 className="h-4 w-4" aria-hidden="true" />
                    View Case Study
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              {/* Right Interactive Screenshot Gallery */}
              <div className="min-w-0 lg:col-span-6">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-400">
                    Real Production Screens ({activeIndex + 1} / {screenshots.length})
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={goToPrev}
                      aria-label="Previous screenshot"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goToNext}
                      aria-label="Next screenshot"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Main Expandable Screenshot Slot */}
                <ScreenshotSlot slot={activeSlot} priority />

                {/* Interactive Thumbnail Switcher */}
                <div
                  className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-4"
                  role="tablist"
                  aria-label="DevHire screen switcher"
                >
                  {screenshots.map((slot, index) => {
                    const isSelected = index === activeIndex;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveIndex(index)}
                        className={`group relative overflow-hidden rounded-xl border p-1 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                          isSelected
                            ? "border-cyan-400/70 bg-cyan-400/12 shadow-md shadow-cyan-500/10"
                            : "border-slate-800/90 bg-slate-950/70 hover:border-slate-600"
                        }`}
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-900">
                          {slot.imageSrc ? (
                            <Image
                              src={slot.imageSrc}
                              alt={slot.shortLabel}
                              fill
                              sizes="140px"
                              className={
                                slot.orientation === "mobile"
                                  ? "object-contain bg-[#060911]"
                                  : "object-cover object-top"
                              }
                            />
                          ) : null}
                        </div>
                        <p
                          className={`mt-1 truncate px-1 font-mono text-[10px] ${
                            isSelected ? "font-semibold text-cyan-200" : "text-slate-400 group-hover:text-slate-200"
                          }`}
                        >
                          {slot.shortLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
