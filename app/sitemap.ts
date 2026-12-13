import type { MetadataRoute } from "next";

const BASE = "https://upailabs.org";

// The date each page's content last changed. Update a date when you change that
// page or the content file behind it; a date that moves on every deploy is worse
// than none, because search engines stop trusting it.
const PAGES: Record<string, string> = {
  "": "2026-12-05",
  "/about": "2026-12-05",
  "/events": "2026-12-05",
  "/research": "2026-11-09",
  "/projects": "2026-12-05",
  "/faqs": "2026-12-05",
  "/support": "2026-12-05",
  "/contact_us": "2026-12-05",
  "/privacy": "2026-12-05",
  "/terms": "2026-12-05",
  "/refund-policy": "2026-12-05",
  "/shipping-policy": "2026-12-05",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(PAGES).map(([route, date]) => ({
    url: BASE + route,
    lastModified: date,
    changeFrequency: route === "" || route === "/events" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
