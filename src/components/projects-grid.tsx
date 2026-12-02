"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  FolderGit2,
} from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { portfolioConfig } from "@/config/portfolio";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/motion-provider";

export function ProjectsGrid() {
  const { additionalProjects } = portfolioConfig;

  return (
    <section
      aria-label="Additional Engineering Projects"
      className="border-b border-slate-800/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-wider text-purple-300 uppercase">
                Additional Projects
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-100 sm:text-2xl">
                Backend APIs, Database Systems &amp; Web Interfaces
              </h3>
            </div>
            <p className="text-xs text-slate-400 sm:text-sm">
              External repository and deployment links appear automatically once configured.
            </p>
          </div>
        </Reveal>

        <StaggerContainer className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {additionalProjects.map((project) => {
            const hasLive = Boolean(project.liveUrl);
            const hasRepo = Boolean(project.repoUrl);
            const hasCaseStudy = Boolean(project.caseStudyHref);
            const hasAnyLink = hasLive || hasRepo || hasCaseStudy;

            return (
              <StaggerItem key={project.id}>
                <article className="glass-panel group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/35">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {project.category}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-lg font-bold text-slate-50 transition-colors group-hover:text-cyan-200">
                      {project.title}
                    </h4>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-purple-300"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-800/80 pt-4">
                    <ul
                      aria-label={`${project.title} technologies`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {hasAnyLink ? (
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                          >
                            Live Demo
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            Source
                          </a>
                        ) : null}

                        {project.caseStudyHref ? (
                          <Link
                            href={project.caseStudyHref}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/30 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200 transition-colors hover:bg-purple-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                          >
                            Case Study
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        ) : null}
                      </div>
                    ) : null}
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
