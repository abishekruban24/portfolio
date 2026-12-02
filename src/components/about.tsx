"use client";

import { Database, Globe, Lock, Server } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion-provider";

const pillarIcons = [Globe, Server, Database, Lock];

export function About() {
  const { about, personal } = portfolioConfig;

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader eyebrow={about.eyebrow} heading={about.heading} />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Narrative Bento Card */}
          <Reveal className="min-w-0 lg:col-span-5" delay={0.05}>
            <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-lg border border-purple-400/25 bg-purple-500/10 px-3 py-1 font-mono text-xs text-purple-200">
                  {personal.academicStage}
                </div>
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-relaxed text-slate-300 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-6 border-t border-slate-800/80 pt-5">
                <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                  Engineering Approach
                </p>
                <p className="mt-1.5 text-sm font-medium text-cyan-200">
                  From schema modeling and secure authentication to cloud deployment.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4 Engineering Pillars Bento Grid */}
          <StaggerContainer className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <StaggerItem key={pillar.title}>
                  <article className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-5 transition-colors duration-200 hover:border-cyan-400/35 sm:p-6">
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-slate-100">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {pillar.detail}
                      </p>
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
