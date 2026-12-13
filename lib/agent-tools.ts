// Read-only tools offered to AI agents, both by the MCP server at /mcp and to
// in-browser agents through WebMCP. Definitions only: no content is imported
// here, so the browser bundle stays small. lib/agent-tools-run.ts runs them.

export const MCP_SERVER = {
  name: "upailabs",
  title: "UPAI Labs",
  version: "1.0.0",
  protocolVersion: "2025-06-18",
  instructions:
    "Read-only information about UPAI Labs Foundation, a not-for-profit in Lucknow, India, and its communities AI Community Lucknow and Lucknow AI Labs: organisation details, events, open-source projects, FAQs and page text.",
} as const;

export const PAGE_PATHS = ["/", "/about", "/what-we-do", "/events", "/partner", "/join", "/projects", "/faqs", "/support", "/governance", "/contact_us"] as const;

export const AGENT_TOOLS = [
  {
    name: "get_organisation",
    description:
      "Get UPAI Labs Foundation's legal details (name, CIN, registered office, email) and the communities it runs.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "list_events",
    description:
      "List UPAI Labs and Lucknow AI Labs events in Lucknow: upcoming first, then past events, newest first. Each has a date, title, type, venue, organisers and a link.",
    inputSchema: {
      type: "object",
      properties: {
        upcoming_only: { type: "boolean", description: "Only events from today on.", default: false },
        type: {
          type: "string",
          enum: ["hackathon", "summit", "workshop", "study-jam", "paper-reading", "meetup", "talk", "ama"],
          description: "Only events of this type.",
        },
        limit: { type: "integer", minimum: 1, maximum: 100, description: "Most past events to return." },
      },
      additionalProperties: false,
    },
  },
  {
    name: "list_projects",
    description: "List UPAI Labs open-source projects with a summary, repository link and whether each is in active development.",
    inputSchema: {
      type: "object",
      properties: {
        active_only: { type: "boolean", description: "Only projects in active development.", default: false },
      },
      additionalProperties: false,
    },
  },
  {
    name: "search_faqs",
    description: "Search UPAI Labs' frequently asked questions (membership, events, partnerships, volunteering). Leave query empty for all.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", maxLength: 200, description: "Words to look for." } },
      additionalProperties: false,
    },
  },
  {
    name: "get_page",
    description: "Get the text of a page on upailabs.org as Markdown.",
    inputSchema: {
      type: "object",
      properties: { path: { type: "string", enum: [...PAGE_PATHS], description: "Page path, e.g. /about." } },
      required: ["path"],
      additionalProperties: false,
    },
  },
] as const;

export type AgentToolName = (typeof AGENT_TOOLS)[number]["name"];
