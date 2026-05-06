import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { HEALTH_CONDITIONS } from "../../business/health-guide";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL,                              lastModified: new Date(), changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/services`,                lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/contact`,                 lastModified: new Date(), changeFrequency: "yearly",  priority: 0.9 },
    { url: `${SITE_URL}/direct-home-care`,        lastModified: new Date(), changeFrequency: "yearly",  priority: 0.8 },
    { url: `${SITE_URL}/insurance`,               lastModified: new Date(), changeFrequency: "yearly",  priority: 0.8 },
    { url: `${SITE_URL}/health-guide`,            lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`,                   lastModified: new Date(), changeFrequency: "yearly",  priority: 0.7 },
    { url: `${SITE_URL}/staff`,                   lastModified: new Date(), changeFrequency: "yearly",  priority: 0.6 },
    { url: `${SITE_URL}/privacy`,                 lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 },
  ];

  const conditionRoutes: MetadataRoute.Sitemap = HEALTH_CONDITIONS.map((c) => ({
    url: `${SITE_URL}/health-guide/${c.id}`,
    lastModified: new Date(),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...conditionRoutes];
}
