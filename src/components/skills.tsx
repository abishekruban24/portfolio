"use client";

import {
  Code2,
  Database,
  Layout,
  ServerCog,
  Wrench,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion-provider";

const categoryIconMap: Record<string, typeof Code2> = {
  programming: Code2,
  frontend: Layout,
  backend: ServerCog,
  database: Database,
  tools: Wrench,
};

export function Skills() {
  const { skills } = portfolioConfig;

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={skills.eyebrow}
            heading={skills.heading}
            description={skills.description}
          />
        </Reveal>

        <StaggerContainer className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skills.categories.map((category, index) => {
            const Icon = categoryIconMap[category.id] ?? Code2;
            // Balanced Bento layout across 6 columns on desktop:
            // First 3 cards take 2 cols each (top row), last 2 cards take 3 cols each (bottom row).
            const spanClass =
              index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <StaggerItem
                key={category.id}
                className={`${spanClass} ${index === 4 ? "md:col-span-2 lg:col-span-3" : ""}`}
              >
                <article className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:border-cyan-400/35">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-slate-100">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400">
                          {category.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-cyan-300 transition-colors duration-200 group-hover:border-cyan-400/40 group-hover:text-cyan-200">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <ul
                      aria-label={`${category.title} technologies`}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {category.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-lg border border-slate-700/75 bg-slate-900/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-200 transition-colors duration-150 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200"
                        >
                          {skill}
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
    </section>
  );
}
