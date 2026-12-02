import type { MetadataRoute } from "next";
import { portfolioConfig } from "@/config/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolioConfig.site.baseUrl,
      lastModified: "2026-11-26",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${portfolioConfig.site.baseUrl}/projects/devhire`,
      lastModified: "2026-11-26",
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
