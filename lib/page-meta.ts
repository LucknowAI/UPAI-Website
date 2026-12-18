import type { Metadata } from "next";

// Page metadata with matching social previews. Next.js replaces the layout's
// openGraph and twitter objects instead of merging them, so a page that sets only
// title and description would be shared on WhatsApp or LinkedIn with the home
// page's title and link. Every page builds its metadata here instead.

export const SITE_IMAGE = { url: "/team.jpg", width: 1200, height: 617, alt: "The UPAI Labs team" };

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "UPAI Labs",
      locale: "en_IN",
      type: "website",
      images: [SITE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: "@AILucknow",
      title,
      description,
      images: [SITE_IMAGE.url],
    },
  };
}
