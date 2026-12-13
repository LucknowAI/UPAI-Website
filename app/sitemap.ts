import type { MetadataRoute } from "next";

const BASE = "https://upailabs.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/what-we-do", "/events", "/partner", "/support", "/governance", "/research", "/projects", "/faqs", "/contact_us", "/privacy", "/terms", "/refund-policy", "/shipping-policy"];
  return routes.map((route) => ({
    url: BASE + route,
    changeFrequency: route === "" || route === "/events" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
