import type { MetadataRoute } from "next";
import { SERVICES, INDUSTRIES, PROJECTS, INSIGHTS, WEBSITE_SHOWCASE } from "@/lib/data";

const BASE = "https://magalas.co.tz";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/websites",
    "/tools",
    "/inspiration",
    "/services",
    "/industries",
    "/work",
    "/about",
    "/insights",
    "/contact",
    "/start",
    "/privacy",
    "/terms",
  ].map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const industryRoutes = INDUSTRIES.map((i) => ({
    url: `${BASE}/industries/${i.slug}`,
    lastModified: new Date(),
  }));

  const workRoutes = PROJECTS.map((p) => ({
    url: `${BASE}/work/${p.slug}`,
    lastModified: new Date(),
  }));

  const insightRoutes = INSIGHTS.map((i) => ({
    url: `${BASE}/insights/${i.slug}`,
    lastModified: new Date(),
  }));

  const websiteRoutes = WEBSITE_SHOWCASE.map((w) => ({
    url: `${BASE}/websites/${w.slug}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...workRoutes,
    ...insightRoutes,
    ...websiteRoutes,
  ];
}
