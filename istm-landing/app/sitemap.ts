import type { MetadataRoute } from "next";
import {
  SITE_URL,
  SKILL_INVENTORY,
} from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/skills`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/docs`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/changelog`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/sponsor`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/llms.txt`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];

  const skillPages: MetadataRoute.Sitemap = SKILL_INVENTORY.map((entry) => ({
    url: entry.href,
    lastModified,
    changeFrequency: "monthly",
    priority: entry.group === "Core" ? 0.8 : 0.7,
  }));

  return [...pages, ...skillPages];
}
