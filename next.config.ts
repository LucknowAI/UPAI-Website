import type { NextConfig } from "next";
import { MARKDOWN_PAGES, markdownUrl } from "./lib/site-pages";

// RFC 8288 Link headers so agents can find each page's Markdown version, and,
// on the home page, llms.txt, the MCP server card and the sitemap.
function agentHeaders() {
  return MARKDOWN_PAGES.map((page) => {
    const links = [`<${markdownUrl(page.path)}>; rel="alternate"; type="text/markdown"`];
    if (page.path === "/") {
      links.push(
        '</llms.txt>; rel="describedby"; type="text/plain"',
        '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
        '</sitemap.xml>; rel="sitemap"; type="application/xml"'
      );
    }
    return { source: page.path, headers: [{ key: "Link", value: links.join(", ") }] };
  });
}

// /about.md and the like are served by app/md; /index.md is the home page.
const markdownSlugs = MARKDOWN_PAGES.filter((page) => page.path !== "/").map((page) => page.path.slice(1));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "standalone",
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
      },
      ...agentHeaders(),
    ];
  },
  async rewrites() {
    return [
      { source: "/.well-known/mcp/server-card.json", destination: "/mcp/server-card" },
      { source: "/index.md", destination: "/md" },
      { source: `/:page(${markdownSlugs.join("|")}).md`, destination: "/md/:page" },
    ];
  },
  async redirects() {
    return [
      // The old hero button pointed to /contact, which never existed.
      { source: "/contact", destination: "/contact_us", permanent: true },
      // Chapters became part of the About page.
      { source: "/labs", destination: "/about#organisation", permanent: true },
    ];
  },
  images: {
    // AVIF first: the hero photo is the largest thing on the home page.
    formats: ["image/avif", "image/webp"],
    // Photos and logos change rarely, so resized images are cached for 30 days.
    minimumCacheTTL: 2592000,
    remotePatterns: [
      { protocol: "https", hostname: "cdn-images-1.medium.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
