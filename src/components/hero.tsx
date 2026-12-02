"use client";

import { motion } from "motion/react";
import {
  ArrowDownRight,
  Download,
  ExternalLink,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { portfolioConfig } from "@/config/portfolio";

export function Hero() {
  const { personal } = portfolioConfig;
  const resumeUrl = personal.resume.url;
  const hasValidResume = Boolean(resumeUrl && resumeUrl.trim().length > 0);
  const linkedinUrl = personal.links.linkedin;
  const hasLinkedin = Boolean(linkedinUrl && linkedinUrl.trim().length > 0);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle developer-themed animated background */}
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-55 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_65%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="animate-ambient-slow pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-ambient-slow pointer-events-none absolute top-12 right-1/6 h-80 w-80 rounded-full bg-purple-500/14 blur-3xl"
        style={{ animationDelay: "-6s" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="min-w-0 lg:col-span-7">
          {personal.availability.available ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-950/35 px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md sm:text-sm"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="truncate">{personal.availability.badgeText}</span>
            </motion.div>
          ) : null}

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
          >
            {personal.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 bg-gradient-to-r from-cyan-300 via-sky-200 to-purple-300 bg-clip-text font-display text-lg font-semibold text-transparent sm:text-xl lg:text-2xl"
          >
            {personal.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {personal.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-300 hover:to-sky-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              Explore My Projects
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            {hasValidResume && resumeUrl ? (
              <a
                href={resumeUrl}
                download={personal.resume.fileName}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                {personal.resume.label}
              </a>
            ) : null}

            <a
              href={personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-slate-600 hover:bg-slate-800/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <GitHubIcon className="h-4 w-4 text-slate-300" aria-hidden="true" />
              GitHub
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            </a>

            {hasLinkedin && linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-purple-400/50 hover:bg-slate-800/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <LinkedInIcon className="h-4 w-4 text-purple-300" aria-hidden="true" />
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              </a>
            ) : (
              <span
                title="LinkedIn URL can be configured in src/config/portfolio.ts"
                className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-700/80 bg-slate-900/40 px-4 py-3 text-sm font-medium text-slate-400"
              >
                <LinkedInIcon className="h-4 w-4 text-purple-300/70" aria-hidden="true" />
                LinkedIn (Placeholder)
              </span>
            )}
          </motion.div>
        </div>

        {/* Developer Engineering Spec Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 lg:col-span-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-6">
            <div
              className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-cyan-500/12 blur-2xl"
              aria-hidden="true"
            />
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400/80" aria-hidden="true" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  developer.profile.ts
                </span>
              </div>
              <Terminal className="h-4 w-4 text-cyan-400/80" aria-hidden="true" />
            </div>

            <div className="mt-4 space-y-3 font-mono text-xs leading-relaxed sm:text-[13px]">
              <div className="text-slate-400">
                <span className="text-purple-300">const</span>{" "}
                <span className="text-cyan-300">engineer</span>{" "}
                <span className="text-slate-500">=</span> {"{"}
              </div>
              <div className="pl-4">
                <span className="text-slate-400">stage:</span>{" "}
                <span className="text-emerald-300">
                  &quot;{personal.academicStage}&quot;
                </span>
                ,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">focus:</span> [
                <span className="text-sky-200">&quot;Full-Stack&quot;</span>,{" "}
                <span className="text-sky-200">&quot;Backend APIs&quot;</span>,{" "}
                <span className="text-sky-200">&quot;Security&quot;</span>],
              </div>
              <div className="pl-4">
                <span className="text-slate-400">flagship:</span>{" "}
                <span className="text-cyan-200">&quot;DevHire Platform&quot;</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">primaryStack:</span> [
                <span className="text-purple-200">&quot;Next.js&quot;</span>,{" "}
                <span className="text-purple-200">&quot;TypeScript&quot;</span>,{" "}
                <span className="text-purple-200">&quot;Spring Boot&quot;</span>,{" "}
                <span className="text-purple-200">&quot;PostgreSQL&quot;</span>],
              </div>
              <div className="pl-4">
                <span className="text-slate-400">internshipReady:</span>{" "}
                <span className="text-cyan-300">true</span>
              </div>
              <div className="text-slate-400">{"};"}</div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-300">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                Auth, RBAC, Databases &amp; Cloud Deployment
              </span>
              <a
                href="#featured-devhire"
                className="shrink-0 font-mono text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                DevHire →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
