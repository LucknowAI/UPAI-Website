// MCP Server Card (SEP-1649), served at /.well-known/mcp/server-card.json
// through a rewrite in next.config.ts.
import { AGENT_TOOLS, MCP_SERVER } from "@/lib/agent-tools";
import { SITE_URL } from "@/lib/site-pages";

export const dynamic = "force-static";


export function GET() {
  const card = {
    name: MCP_SERVER.name,
    title: MCP_SERVER.title,
    version: MCP_SERVER.version,
    description: MCP_SERVER.instructions,
    protocolVersion: MCP_SERVER.protocolVersion,
    endpoint: `${SITE_URL}/mcp`,
    transport: { type: "streamable-http", url: `${SITE_URL}/mcp` },
    authentication: { required: false },
    capabilities: { tools: { listChanged: false } },
    tools: AGENT_TOOLS.map((t) => ({ name: t.name, description: t.description })),
    websiteUrl: SITE_URL,
    documentation: `${SITE_URL}/llms.txt`,
    provider: { name: "UPAI Labs Foundation", url: SITE_URL },
  };
  return new Response(JSON.stringify(card, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
