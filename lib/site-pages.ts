// Every public page of upailabs.org, in one list.
//
// The sitemap, the Markdown versions of pages for AI agents (/about.md, and
// "Accept: text/markdown" on the page itself), their Link headers, the MCP
// get_page tool and the tests all read from here. Adding a page means adding
// one entry.
//
// updated  The date the page's content last changed (YYYY-MM-DD). Change it
//          when you change the page or the content file behind it. A date that
//          moves on every deploy is worse than none: search engines stop
//          trusting it.
// agents   One line for AI agents about what the page covers. A page with it
//          gets a Markdown version; it also needs a case in pageMarkdown()
//          (lib/agent-content.ts), which the type checker enforces.

export const SITE_URL = "https://upailabs.org";

type SitePage = {
  readonly path: `/${string}`;
  readonly title: string;
  readonly updated: `${number}-${number}-${number}`;
  readonly agents?: string;
};

export const SITE_PAGES = [
  { path: "/", title: "Home", updated: "2026-12-21", agents: "what UPAI Labs is and how it works" },
  { path: "/about", title: "About", updated: "2026-12-13", agents: "how the Foundation is organised, its directors and partners" },
  { path: "/what-we-do", title: "What we do", updated: "2026-12-21", agents: "the two wings of the Lucknow chapter and what each runs" },
  { path: "/events", title: "Events", updated: "2026-12-21", agents: "upcoming and past events" },
  { path: "/partner", title: "Partner with us", updated: "2026-12-13", agents: "how colleges, companies and communities work with us" },
  { path: "/join", title: "Join us", updated: "2026-12-21", agents: "where to join and follow each wing, and other ways to take part" },
  { path: "/support", title: "Support us", updated: "2026-12-14", agents: "what gifts make possible and how to give" },
  { path: "/governance", title: "Governance and transparency", updated: "2026-12-13", agents: "registration, tax and compliance status, documents and grievances" },
  { path: "/research", title: "Research", updated: "2026-12-21" },
  { path: "/projects", title: "Projects", updated: "2026-12-21", agents: "open-source projects" },
  { path: "/faqs", title: "FAQs", updated: "2026-12-21", agents: "common questions" },
  { path: "/contact_us", title: "Contact", updated: "2026-12-05", agents: "partnerships, speaking and volunteering" },
  { path: "/privacy", title: "Privacy", updated: "2026-12-21" },
  { path: "/terms", title: "Terms of use", updated: "2026-12-05" },
  { path: "/refund-policy", title: "Cancellation and refunds", updated: "2026-12-14" },
  { path: "/shipping-policy", title: "Shipping and delivery", updated: "2026-12-14" },
] as const satisfies readonly SitePage[];

type Page = (typeof SITE_PAGES)[number];

/** Pages that have a Markdown version for AI agents. */
export type MarkdownPage = Extract<Page, { agents: string }>;
export type MarkdownPath = MarkdownPage["path"];

export const MARKDOWN_PAGES: readonly MarkdownPage[] = SITE_PAGES.filter(
  (page): page is MarkdownPage => "agents" in page
);

export const MARKDOWN_PATHS: readonly MarkdownPath[] = MARKDOWN_PAGES.map((page) => page.path);

export function isMarkdownPath(path: string): path is MarkdownPath {
  return (MARKDOWN_PATHS as readonly string[]).includes(path);
}

export function markdownPage(path: MarkdownPath): MarkdownPage {
  const page = MARKDOWN_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`No Markdown page for ${path}`);
  return page;
}

/** Where the Markdown version of a page is served: /index.md for the home page, /about.md for /about. */
export function markdownUrl(path: MarkdownPath): string {
  return path === "/" ? "/index.md" : `${path}.md`;
}
