import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const LAST_MODIFIED_BY_ROUTE: Record<string, string> = {
  "": "2026-12-26",
  "/about": "2026-12-26",
  "/accommodation": "2026-12-26",
  "/experiences": "2026-12-26",
  "/gallery": "2026-12-26",
  "/location": "2026-12-23",
  "/reservations": "2026-12-23",
  "/contact": "2026-12-26",
  "/privacy-policy": "2026-12-23",
  "/terms": "2026-12-23",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.deployment.siteUrl;
  const routes = Object.keys(LAST_MODIFIED_BY_ROUTE);

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(`${LAST_MODIFIED_BY_ROUTE[route]}T00:00:00.000Z`),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
