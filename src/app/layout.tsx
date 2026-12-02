import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { portfolioConfig } from "@/config/portfolio";
import { MotionProvider } from "@/components/motion-provider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolioConfig.site.baseUrl),
  title: portfolioConfig.site.title,
  description: portfolioConfig.site.description,
  keywords: [
    "Abishek Ruban",
    "Software Engineer Portfolio",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Spring Boot",
    "DevHire",
  ],
  authors: [{ name: portfolioConfig.personal.name }],
  openGraph: {
    type: "website",
    locale: portfolioConfig.site.locale,
    url: portfolioConfig.site.baseUrl,
    title: portfolioConfig.site.title,
    description: portfolioConfig.site.description,
    siteName: `${portfolioConfig.personal.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioConfig.site.title,
    description: portfolioConfig.site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#04060a] text-[#f4f7fb] selection:bg-cyan-400/25">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:outline-none"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
