"use client";

import { Award, Briefcase, GraduationCap } from "lucide-react";
import { portfolioConfig, type TimelineEntry } from "@/config/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion-provider";

const typeIconMap: Record<TimelineEntry["type"], typeof GraduationCap> = {
  education: GraduationCap,
  experience: Briefcase,
  certification: Award,
};

export function Timeline() {
  const { timeline } = portfolioConfig;

  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={timeline.eyebrow}
            heading={timeline.heading}
            description={timeline.description}
          />
        </Reveal>

        <div className="relative mt-12">
          {/* Vertical connector line */}
          <div
            className="absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-cyan-400/50 via-purple-400/35 to-slate-800 sm:left-6"
            aria-hidden="true"
          />

          <StaggerContainer className="space-y-6">
            {timeline.items.map((item) => {
              const Icon = typeIconMap[item.type];
              return (
                <StaggerItem key={item.id}>
                  <article className="relative pl-14 sm:pl-16">
                    {/* Timeline node */}
                    <div
                      className="absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-[#0a0f18] text-cyan-300 shadow-md sm:h-12 sm:w-12"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="glass-panel rounded-2xl p-5 transition-colors duration-200 hover:border-cyan-400/30 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-0.5 font-mono text-xs text-purple-200">
                          {item.statusLabel}
                        </span>
                        <span className="font-mono text-xs text-slate-400">
                          {item.timeframe}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-bold text-slate-50 sm:text-xl">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-cyan-300/90">
                        {item.organization}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>

                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
