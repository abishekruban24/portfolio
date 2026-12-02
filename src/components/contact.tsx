"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeader } from "@/components/section-header";
import { Reveal } from "@/components/motion-provider";

export function Contact() {
  const { contact, personal } = portfolioConfig;
  const [copied, setCopied] = useState(false);

  const email = personal.links.email;
  const hasEmail = Boolean(email && email.trim().length > 0);
  const linkedin = personal.links.linkedin;
  const hasLinkedin = Boolean(linkedin && linkedin.trim().length > 0);

  async function handleCopyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={contact.eyebrow}
            heading={contact.heading}
            description={contact.description}
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Internship Availability Banner Card */}
          <Reveal delay={0.06} className="min-w-0 lg:col-span-5">
            <div className="glass-panel flex h-full min-w-0 flex-col justify-between rounded-2xl border border-cyan-400/20 p-5 sm:p-7">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Internship Availability
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-50">
                  {personal.availability.badgeText}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {personal.availability.detailText}
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 text-xs break-words text-slate-400">
                Direct channels only — no third-party form backend required. Update contact details in{" "}
                <code className="font-mono break-all text-cyan-300">src/config/portfolio.ts</code>.
              </div>
            </div>
          </Reveal>

          {/* Direct Channels Bento Grid */}
          <Reveal delay={0.12} className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* GitHub Profile Card */}
            <a
              href={personal.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex min-w-0 flex-col justify-between rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:col-span-2 sm:p-6"
            >
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-slate-100 transition-colors group-hover:border-cyan-400/40 group-hover:text-cyan-300">
                    <GitHubIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-slate-400 uppercase">
                      GitHub Profile
                    </p>
                    <p className="mt-0.5 truncate font-display text-base font-semibold text-slate-100">
                      github.com/abishekruban24
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Explore public repositories, commits, and full-stack source code including DevHire.
              </p>
            </a>

            {/* Email Card */}
            <div className="glass-panel flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-6">
              <div className="min-w-0">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-cyan-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-slate-400 uppercase">
                      Email
                    </p>
                    <p className="truncate font-display text-sm font-semibold text-slate-100">
                      {hasEmail && email ? email : "Email Placeholder"}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed break-words text-slate-400">
                  {hasEmail
                    ? "Send an email directly or copy the address to your clipboard."
                    : "Configure personal.links.email in portfolio.ts to enable direct mailto and Copy Email."}
                </p>
              </div>

              {hasEmail && email ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-400/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-dashed border-slate-700/80 bg-slate-950/60 px-3 py-1.5 font-mono text-[11px] text-slate-400">
                  Copy Email · Pending Setup
                </div>
              )}
            </div>

            {/* LinkedIn Card */}
            {hasLinkedin && linkedin ? (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel group flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-purple-400/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-purple-300">
                        <LinkedInIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-xs text-slate-400 uppercase">
                          LinkedIn
                        </p>
                        <p className="font-display text-sm font-semibold text-slate-100">
                          Connect on LinkedIn
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 text-slate-400 group-hover:text-purple-300"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    View profile updates, networking, and placement announcements.
                  </p>
                </div>
              </a>
            ) : (
              <div className="glass-panel flex min-w-0 flex-col justify-between rounded-2xl p-5 sm:p-6">
                <div className="min-w-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-purple-300/80">
                      <LinkedInIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-slate-400 uppercase">
                        LinkedIn
                      </p>
                      <p className="truncate font-display text-sm font-semibold text-slate-200">
                        LinkedIn Placeholder
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed break-words text-slate-400">
                    Configure <code className="font-mono break-all text-purple-300">personal.links.linkedin</code> in portfolio.ts to activate this profile link.
                  </p>
                </div>
                <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-dashed border-slate-700/80 bg-slate-950/60 px-3 py-1.5 font-mono text-[11px] text-slate-400">
                  Profile Link · Pending Setup
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
