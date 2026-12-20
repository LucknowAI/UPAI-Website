import {
  eventsMarkdown,
  faqsMarkdown,
  organisationMarkdown,
  pageMarkdown,
  projectsMarkdown,
} from "@/lib/agent-content";
import { communities } from "@/content/communities";
import { isMarkdownPath } from "@/lib/site-pages";
import { AGENT_TOOLS } from "@/lib/agent-tools";

type Args = Record<string, unknown>;

export class ToolInputError extends Error {}

const bool = (v: unknown) => v === true;

/** Runs one of AGENT_TOOLS and returns Markdown text. Throws ToolInputError on bad input. */
export function runAgentTool(name: string, args: Args = {}): string {
  if (!AGENT_TOOLS.some((t) => t.name === name)) throw new ToolInputError(`Unknown tool: ${name}`);
  switch (name) {
    case "get_organisation":
      return [
        organisationMarkdown(),
        "",
        "Communities run by the Foundation:",
        ...communities.map((c) => `- ${c.name} (${c.href}): ${c.summary}`),
      ].join("\n");
    case "list_events": {
      const limit = typeof args.limit === "number" ? Math.min(Math.max(Math.floor(args.limit), 1), 100) : undefined;
      const type = typeof args.type === "string" ? args.type : undefined;
      return eventsMarkdown({ upcomingOnly: bool(args.upcoming_only), limit, type });
    }
    case "list_projects":
      return projectsMarkdown(bool(args.active_only));
    case "search_faqs":
      return faqsMarkdown(typeof args.query === "string" ? args.query.slice(0, 200) : undefined);
    case "get_page": {
      const path = args.path;
      if (typeof path !== "string" || !isMarkdownPath(path)) throw new ToolInputError("path must be one of the listed pages");
      return pageMarkdown(path);
    }
  }
  throw new ToolInputError(`Unknown tool: ${name}`);
}
