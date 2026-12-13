// Plain-text views of the site for AI agents: the Markdown pages (/index.md,
// /about.md, ...), /llms.txt and the MCP tools all read from here. Everything
// comes from the same content files as the HTML pages, so nothing new is claimed.
import { organisation } from "@/content/organisation";
import { communities, membersAsOf } from "@/content/communities";
import { projects, ALL_PROJECTS_URL } from "@/content/projects";
import { directors } from "@/content/people";
import { partnerCommunities, organisations as partnerOrgs } from "@/content/partners";
import { costs } from "@/content/support";
import faqs from "@/Data/faqdata.json";
import {
  allEvents,
  eventUrl,
  formatEventDate,
  pastEvents,
  upcomingEvents,
  TYPE_LABELS,
  type EventItem,
} from "@/lib/events";

export const BASE = "https://upailabs.org";

export const SUMMARY = `${organisation.legalName} (UPAI Labs) is a ${organisation.type} based in Lucknow, Uttar Pradesh, India. It builds AI talent, open source and research in Uttar Pradesh through two communities: AI Community Lucknow and Lucknow AI Labs.`;

/** Pages that have a Markdown version, keyed by their HTML path. */
export const MARKDOWN_PAGES = {
  "/": { md: "/index.md", title: "Home", about: "what UPAI Labs is and how it works" },
  "/about": { md: "/about.md", title: "About", about: "how the Foundation is organised, its directors and partners" },
  "/events": { md: "/events.md", title: "Events", about: "upcoming and past events" },
  "/projects": { md: "/projects.md", title: "Projects", about: "open-source projects" },
  "/faqs": { md: "/faqs.md", title: "FAQs", about: "common questions" },
  "/support": { md: "/support.md", title: "Support us", about: "what the work costs and ways to give" },
  "/contact_us": { md: "/contact_us.md", title: "Contact", about: "partnerships, speaking and volunteering" },
} as const;

export type PagePath = keyof typeof MARKDOWN_PAGES;

export function isPagePath(p: string): p is PagePath {
  return Object.prototype.hasOwnProperty.call(MARKDOWN_PAGES, p);
}

function answerText(a: string | string[]): string {
  return Array.isArray(a) ? a.join("\n\n") : a;
}

export function organisationMarkdown(): string {
  return [
    `- Legal name: ${organisation.legalName}`,
    `- Type: ${organisation.type}`,
    ...(organisation.cin ? [`- CIN: ${organisation.cin}`] : []),
    `- Registered office: ${organisation.registeredOffice.join(", ")}`,
    `- Email: ${organisation.email}`,
    ...(organisation.phone ? [`- Phone: ${organisation.phone}`] : []),
    `- Website: ${BASE}`,
  ].join("\n");
}

function communitiesMarkdown(): string {
  return communities
    .map((c) => `- [${c.name}](${c.href}): ${c.role}. ${c.summary} ${c.members} members (as of ${membersAsOf}).`)
    .join("\n");
}

export function eventLine(e: EventItem): string {
  const url = eventUrl(e);
  const title = url ? `[${e.title}](${url})` : e.title;
  const bits = [TYPE_LABELS[e.type] ?? e.type, e.format, e.venue, `organised by ${e.organisers}`].filter(Boolean);
  return `- ${formatEventDate(e.date)}: ${title} (${bits.join(", ")})`;
}

export function eventsMarkdown(opts: { upcomingOnly?: boolean; limit?: number; type?: string } = {}): string {
  const filter = (list: EventItem[]) =>
    (opts.type ? list.filter((e) => e.type === opts.type) : list).slice(0, opts.limit ?? list.length);
  const upcoming = filter(upcomingEvents());
  const lines = ["## Upcoming events", "", upcoming.length ? upcoming.map(eventLine).join("\n") : "None announced yet. Follow AI Community Lucknow on Commudle for new dates.", ""];
  if (!opts.upcomingOnly) {
    lines.push("## Past events (newest first)", "", filter(pastEvents()).map(eventLine).join("\n"), "");
  }
  return lines.join("\n");
}

export function projectsMarkdown(activeOnly = false): string {
  const list = activeOnly ? projects.filter((p) => p.active) : projects;
  return [
    ...list.map((p) => {
      const extra = [p.active ? "in active development" : `last updated ${p.updated}`, p.live ? `site: ${p.live.href}` : ""].filter(Boolean);
      return `- [${p.name}](${p.repo}): ${p.summary} (${extra.join("; ")})`;
    }),
    "",
    `Full list, including earlier projects: ${ALL_PROJECTS_URL}`,
  ].join("\n");
}

export function faqsMarkdown(query?: string): string {
  const q = query?.trim().toLowerCase();
  const list = q
    ? faqs.filter((f) => (f.question + " " + answerText(f.answer)).toLowerCase().includes(q))
    : faqs;
  if (!list.length) return `No FAQ matches "${query}". All questions: ${BASE}/faqs`;
  return list.map((f) => `### ${f.question}\n\n${answerText(f.answer)}`).join("\n\n");
}

function linksMarkdown(): string {
  return Object.entries(MARKDOWN_PAGES)
    .filter(([path]) => path !== "/")
    .map(([path, p]) => `- [${p.title}](${BASE}${p.md}): ${p.about}. HTML: ${BASE}${path}`)
    .join("\n");
}

export function pageMarkdown(path: PagePath): string {
  switch (path) {
    case "/":
      return [
        "# UPAI Labs Foundation",
        "",
        `> ${SUMMARY}`,
        "",
        "## How it works",
        "",
        communitiesMarkdown(),
        "- Open source: members build projects in the open under github.com/LucknowAI.",
        "",
        "## Organisation",
        "",
        organisationMarkdown(),
        "",
        eventsMarkdown({ upcomingOnly: true }),
        "## More",
        "",
        linksMarkdown(),
        "",
      ].join("\n");
    case "/about":
      return [
        "# About UPAI Labs",
        "",
        SUMMARY,
        "",
        "## Communities we run",
        "",
        communitiesMarkdown(),
        "",
        "## Partner communities",
        "",
        partnerCommunities.map((p) => `- ${p.href ? `[${p.name}](${p.href})` : p.name}`).join("\n"),
        "",
        "## Directors",
        "",
        directors.map((d) => `- ${d.name}, ${d.role}: ${d.line}`).join("\n"),
        "",
        "## Organisations that have supported our events",
        "",
        partnerOrgs.map((p) => `- ${p.href ? `[${p.name}](${p.href})` : p.name}`).join("\n"),
        "",
        "## Registration",
        "",
        organisationMarkdown(),
        "",
      ].join("\n");
    case "/events":
      return [`# Events`, "", `${allEvents.length} events run or co-run by UPAI Labs and its communities.`, "", eventsMarkdown()].join("\n");
    case "/projects":
      return ["# Open-source projects", "", projectsMarkdown(), ""].join("\n");
    case "/faqs":
      return ["# Frequently asked questions", "", faqsMarkdown(), ""].join("\n");
    case "/support":
      return [
        "# Support UPAI Labs",
        "",
        `${organisation.legalName} is a ${organisation.type}. Gifts pay for the work below.`,
        "",
        "## What the work costs",
        "",
        costs.map((c) => `- ${c.amount}: ${c.what}`).join("\n"),
        "",
        `To give, visit ${BASE}/support or write to ${organisation.email}.`,
        "",
      ].join("\n");
    case "/contact_us":
      return [
        "# Contact UPAI Labs",
        "",
        `Write to ${organisation.email} about partnerships, speaking, sponsoring an event or volunteering, or use the form at ${BASE}/contact_us.`,
        "",
        organisationMarkdown(),
        "",
      ].join("\n");
  }
}

export function llmsTxt(): string {
  return [
    "# UPAI Labs Foundation",
    "",
    `> ${SUMMARY}`,
    "",
    organisationMarkdown(),
    "",
    "## Communities",
    "",
    communitiesMarkdown(),
    "",
    "## Pages",
    "",
    `- [Home](${BASE}/index.md): ${MARKDOWN_PAGES["/"].about}`,
    linksMarkdown(),
    `- [Research](${BASE}/research): research and paper reading sessions`,
    "",
    "## Open-source projects",
    "",
    projectsMarkdown(),
    "",
    "## For agents",
    "",
    `- Every page above has a Markdown version; you can also request any of them with the header \`Accept: text/markdown\`.`,
    `- MCP server (read-only, no sign-in): ${BASE}/mcp. Server card: ${BASE}/.well-known/mcp/server-card.json`,
    "",
    "## FAQs",
    "",
    faqsMarkdown(),
    "",
  ].join("\n");
}
