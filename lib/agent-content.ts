// Plain-text views of the site for AI agents: the Markdown pages (/index.md,
// /about.md, ...), /llms.txt and the MCP tools all read from here. Everything
// comes from the same content files as the HTML pages, so nothing new is claimed.
import { organisation } from "@/content/organisation";
import { chapter, communities, membersAsOf } from "@/content/communities";
import { projects, ALL_PROJECTS_URL } from "@/content/projects";
import { directors } from "@/content/people";
import { partnerCommunities, organisations as partnerOrgs } from "@/content/partners";
import { notes as supportNotes, outcomes as supportOutcomes, support, uses as supportUses } from "@/content/support";
import { PARTNER_CONTACT, partnerSteps, partnerWays } from "@/content/partner";
import { joinWings, otherWays } from "@/content/join";
import { documentsOnRequest, incorporated, legalForm, registrations } from "@/content/governance";
import faqs from "@/content/faqs.json";
import { MARKDOWN_PAGES, markdownPage, markdownUrl, SITE_URL, type MarkdownPath } from "@/lib/site-pages";
import {
  allEvents,
  eventTypes,
  eventUrl,
  hasType,
  formatEventDate,
  pastEvents,
  upcomingEvents,
  TYPE_LABELS,
  type EventItem,
} from "@/lib/events";

export const SUMMARY = `${organisation.legalName} (UPAI Labs) is a ${organisation.type} based in Lucknow, Uttar Pradesh, India. It builds AI and technology talent, open source and research in Uttar Pradesh, city by city. Its first chapter is Lucknow, with two wings: AI Community Lucknow, the community wing, and Lucknow AI Labs, the research and development wing.`;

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
    `- Website: ${SITE_URL}`,
  ].join("\n");
}

function communitiesMarkdown(): string {
  return communities
    .map((c) => `- [${c.name}](${c.href}), ${c.wing.toLowerCase()}: ${c.summary} ${c.members} members (as of ${membersAsOf}).`)
    .join("\n");
}

export function eventLine(e: EventItem): string {
  const url = eventUrl(e);
  const title = url ? `[${e.title}](${url})` : e.title;
  const types = eventTypes(e).map((t) => TYPE_LABELS[t] ?? t).join(" and ");
  const bits = [types, e.format, e.venue, `organised by ${e.organisers}`].filter(Boolean);
  return `- ${formatEventDate(e.date)}: ${title} (${bits.join(", ")})`;
}

export function eventsMarkdown(opts: { upcomingOnly?: boolean; limit?: number; type?: string } = {}): string {
  const filter = (list: EventItem[]) =>
    (opts.type ? list.filter((e) => hasType(e, opts.type!)) : list).slice(0, opts.limit ?? list.length);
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
  if (!list.length) return `No FAQ matches "${query}". All questions: ${SITE_URL}/faqs`;
  return list.map((f) => `### ${f.question}\n\n${answerText(f.answer)}`).join("\n\n");
}

function linksMarkdown(): string {
  return MARKDOWN_PAGES.filter((p) => p.path !== "/")
    .map((p) => `- [${p.title}](${SITE_URL}${markdownUrl(p.path)}): ${p.agents}. HTML: ${SITE_URL}${p.path}`)
    .join("\n");
}

export function pageMarkdown(path: MarkdownPath): string {
  switch (path) {
    case "/":
      return [
        "# UPAI Labs Foundation",
        "",
        `> ${SUMMARY}`,
        "",
        `## Our ${chapter.name} (${chapter.since})`,
        "",
        communitiesMarkdown(),
        `- Partner communities we co-run events with: ${partnerCommunities.map((p) => p.name).join(", ")}.`,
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
        `## How we are organised`,
        "",
        `${organisation.legalName} runs one chapter so far, the ${chapter.name}, with two wings:`,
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
    case "/what-we-do":
      return [
        "# What we do",
        "",
        `Each UPAI Labs chapter is a city with two wings. The ${chapter.name} is the first.`,
        "",
        ...communities.flatMap((c) => [
          `## ${c.name} (${c.wing.toLowerCase()})`,
          "",
          `${c.summary} Website: ${c.href}`,
          "",
          ...c.activities.map((a) => `- ${a.title}: ${a.text}${a.link ? ` [${a.link.label}](${a.link.href.startsWith("/") ? SITE_URL + a.link.href : a.link.href})` : ""}`),
          "",
        ]),
      ].join("\n");
    case "/partner":
      return [
        "# Partner with us",
        "",
        "## Ways to work with us",
        "",
        partnerWays.map((w) => `- ${w.title}: ${w.text}`).join("\n"),
        "",
        "## How it works",
        "",
        partnerSteps.map((st, n) => `${n + 1}. ${st.lead}${st.rest}`).join("\n"),
        "",
        `Start a conversation: ${SITE_URL}${PARTNER_CONTACT} or write to ${organisation.email}.`,
        "",
        "## Partner communities",
        "",
        partnerCommunities.map((p) => `- ${p.href ? `[${p.name}](${p.href})` : p.name}`).join("\n"),
        "",
        "## Organisations that have supported our events",
        "",
        partnerOrgs.map((p) => `- ${p.href ? `[${p.name}](${p.href})` : p.name}`).join("\n"),
        "",
      ].join("\n");
    case "/join":
      return [
        "# Join us",
        "",
        `The ${chapter.name} has two wings. New to AI: start with AI Community Lucknow. Already building, or want to do research: start with Lucknow AI Labs. Joining either is free.`,
        "",
        ...joinWings.flatMap((w) => {
          const c = communities.find((x) => x.name === w.community);
          return [
            `## ${w.community}${c ? ` (${c.wing.toLowerCase()})` : ""}`,
            "",
            `${w.audience}${c ? ` ${c.members} members on Commudle (as of ${membersAsOf}).` : ""}`,
            "",
            `Start here: [${w.primary.label}](${w.primary.href})`,
            "",
            w.groups.map((g) => `- ${g.name}: ${g.links.map((l) => `[${l.label}](${l.href})`).join(", ")}`).join("\n"),
            "",
          ];
        }),
        "## Other ways to take part",
        "",
        otherWays.map((o) => `- ${o.title}: ${o.text} [${o.link.label}](${o.link.href.startsWith("/") ? SITE_URL + o.link.href : o.link.href})`).join("\n"),
        "",
      ].join("\n");
    case "/support":
      return [
        "# Support UPAI Labs",
        "",
        `${organisation.legalName} is a ${organisation.type}.`,
        "",
        "## What your support makes possible",
        "",
        supportOutcomes.map((o) => `- ${o.title}: ${o.text}`).join("\n"),
        "",
        "## Where the money goes",
        "",
        supportUses.map((u) => `- ${u}`).join("\n"),
        "",
        "## Before you give",
        "",
        supportNotes.map((n) => `- ${n.title}: ${n.text}`).join("\n"),
        "",
        support.donationUrl
          ? `To give once: ${support.donationUrl}`
          : support.donationButtonId
          ? `To give once, use the form at ${SITE_URL}/support.`
          : `To give, write to ${organisation.email}; the giving form at ${SITE_URL}/support is being set up.`,
        ...(support.monthlyUrl ? [`To give every month: ${support.monthlyUrl}`] : []),
        "",
      ].join("\n");
    case "/governance":
      return [
        "# Governance and transparency",
        "",
        "## Registration",
        "",
        [
          `- Legal name: ${organisation.legalName}`,
          `- Type: ${legalForm}`,
          ...(organisation.cin ? [`- CIN: ${organisation.cin}`] : []),
          `- Incorporated: ${incorporated}`,
          `- Registered office: ${organisation.registeredOffice.join(", ")}`,
          `- Directors: ${directors.map((d) => d.name).join(", ")}`,
        ].join("\n"),
        "",
        "## Tax and compliance status",
        "",
        registrations.map((r) => `- ${r.name} (${r.allows}): ${r.status}`).join("\n"),
        "",
        "## Documents on request",
        "",
        documentsOnRequest.map((d) => `- ${d}`).join("\n"),
        "",
        `Ask for documents, or raise a query or grievance, at ${organisation.grievanceContact || organisation.email}.`,
        "",
      ].join("\n");
    case "/contact_us":
      return [
        "# Contact UPAI Labs",
        "",
        `Write to ${organisation.email} about partnerships, speaking, sponsoring an event or volunteering, or use the form at ${SITE_URL}/contact_us.`,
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
    `- [Home](${SITE_URL}${markdownUrl("/")}): ${markdownPage("/").agents}`,
    linksMarkdown(),
    `- [Research](${SITE_URL}/research): research and paper reading sessions`,
    "",
    "## Open-source projects",
    "",
    projectsMarkdown(),
    "",
    "## For agents",
    "",
    `- The .md links above are Markdown versions of the pages. Requesting a page itself with the header \`Accept: text/markdown\` returns the same Markdown.`,
    `- MCP server (read-only, no sign-in): ${SITE_URL}/mcp. Server card: ${SITE_URL}/.well-known/mcp/server-card.json`,
    "",
    "## FAQs",
    "",
    faqsMarkdown(),
    "",
  ].join("\n");
}
