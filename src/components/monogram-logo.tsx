import Link from "next/link";
import { portfolioConfig } from "@/config/portfolio";

export function MonogramLogo({ href = "/#home" }: { href?: string }) {
  return (
    <Link
      href={href}
      aria-label={`${portfolioConfig.personal.name} — Home`}
      className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-slate-900/90 shadow-inner transition-colors duration-200 group-hover:border-cyan-400/70">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:scale-105"
        >
          <defs>
            <linearGradient id="ar-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
          <path
            d="M3.5 19L8 5.5L12.5 19M5.2 14.5H10.8"
            stroke="url(#ar-grad)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 19V5.5H18.2C20 5.5 21 6.6 21 8.4C21 10.2 20 11.3 18.2 11.3H14.5M18 11.5L21 19"
            stroke="#f4f7fb"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="hidden font-display text-sm font-semibold tracking-tight text-slate-100 sm:inline-block">
        {portfolioConfig.personal.name}
      </span>
    </Link>
  );
}
