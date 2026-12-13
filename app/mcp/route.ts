// A small read-only MCP server (Streamable HTTP, stateless, JSON responses).
// No sign-in and no side effects: every tool only reads the site's content files.
// Spec: https://modelcontextprotocol.io/specification/2025-06-18/basic/transports
import { AGENT_TOOLS, MCP_SERVER } from "@/lib/agent-tools";
import { runAgentTool, ToolInputError } from "@/lib/agent-tools-run";

const SUPPORTED_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_BODY = 16 * 1024;

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
};

type JsonRpcId = string | number | null;

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS },
  });
}

const ok = (id: JsonRpcId, result: unknown) => reply({ jsonrpc: "2.0", id, result });
const fail = (id: JsonRpcId, code: number, message: string, status = 200) =>
  reply({ jsonrpc: "2.0", id, error: { code, message } }, status);

export async function POST(req: Request) {
  const text = await req.text();
  if (text.length > MAX_BODY) return fail(null, -32600, "Request too large", 413);

  let msg: { jsonrpc?: string; id?: JsonRpcId; method?: string; params?: Record<string, unknown> };
  try {
    msg = JSON.parse(text);
  } catch {
    return fail(null, -32700, "Parse error", 400);
  }
  if (!msg || typeof msg !== "object" || Array.isArray(msg) || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") {
    return fail(null, -32600, "Invalid request", 400);
  }

  // Notifications (no id) get no body.
  if (msg.id === undefined) return new Response(null, { status: 202, headers: CORS });
  const id = msg.id;
  const params = msg.params ?? {};

  switch (msg.method) {
    case "initialize": {
      const asked = typeof params.protocolVersion === "string" ? params.protocolVersion : "";
      return ok(id, {
        protocolVersion: SUPPORTED_VERSIONS.includes(asked) ? asked : MCP_SERVER.protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: MCP_SERVER.name, title: MCP_SERVER.title, version: MCP_SERVER.version },
        instructions: MCP_SERVER.instructions,
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, {
        tools: AGENT_TOOLS.map((t) => ({ ...t, annotations: { readOnlyHint: true, openWorldHint: false } })),
      });
    case "tools/call": {
      const name = typeof params.name === "string" ? params.name : "";
      const args = params.arguments && typeof params.arguments === "object" ? (params.arguments as Record<string, unknown>) : {};
      try {
        return ok(id, { content: [{ type: "text", text: runAgentTool(name, args) }] });
      } catch (e) {
        if (e instanceof ToolInputError) {
          if (e.message.startsWith("Unknown tool")) return fail(id, -32602, e.message);
          return ok(id, { content: [{ type: "text", text: e.message }], isError: true });
        }
        return fail(id, -32603, "Internal error");
      }
    }
    default:
      return fail(id, -32601, "Method not found");
  }
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

// This server does not open server-to-client streams.
export function GET() {
  return new Response("Method Not Allowed. Send JSON-RPC requests with POST.", {
    status: 405,
    headers: { Allow: "POST, OPTIONS", ...CORS },
  });
}
