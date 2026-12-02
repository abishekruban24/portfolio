import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { portfolioConfig } from "@/config/portfolio";
import { MonogramLogo } from "@/components/monogram-logo";

export function Footer() {
  const { personal, site } = portfolioConfig;

  return (
    <footer className="border-t border-slate-800/80 bg-[#04060a] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <MonogramLogo href="/#home" />
          <p className="text-xs text-slate-400">
            © {site.copyrightYear} {personal.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/projects/devhire"
            className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            DevHire Case Study
          </Link>
          <a
            href={personal.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
