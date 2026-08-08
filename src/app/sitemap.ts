import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://tarot-8ce.pages.dev";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly" as const, priority: 1 },
    { url: `${base}/draw`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${base}/cards`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${base}/daily`, lastModified: now, changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${base}/articles/tarot-intro`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${base}/articles/major-arcana`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${base}/articles/spreads`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${base}/articles/reversed-reading`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 },
  ];
}
