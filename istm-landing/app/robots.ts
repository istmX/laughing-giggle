import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-metadata";

// IstmXSkills: 22 core engineering skills and 20 workflow guides.
// Every documented skill has a page under /docs and is listed in the sitemap.
// /llms.txt is the plain text skill inventory for AI agents and crawlers.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/llms.txt"],
      disallow: ["/api/", "/.next/"],
    },
    host: SITE_URL,
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
