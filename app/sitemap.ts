import type { MetadataRoute } from "next";
import { SITE_PAGES, SITE_URL } from "@/lib/site-pages";

// Pages and their last-changed dates come from lib/site-pages.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PAGES.map((page) => ({
    url: SITE_URL + (page.path === "/" ? "" : page.path),
    lastModified: page.updated,
    changeFrequency: page.path === "/" || page.path === "/events" ? "weekly" : "monthly",
    priority: page.path === "/" ? 1 : 0.7,
  }));
}
