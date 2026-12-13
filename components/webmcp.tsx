"use client";

import { useEffect } from "react";
import { AGENT_TOOLS } from "@/lib/agent-tools";

// WebMCP: offers the site's read-only tools to AI agents running in the browser
// (navigator.modelContext). Each tool calls the site's MCP server at /mcp, so the
// answers are the same as for agents that connect to /mcp directly.
// Browsers without WebMCP skip this entirely.

type ModelContext = {
  registerTool: (tool: {
    name: string;
    description: string;
    inputSchema: object;
    annotations?: { readOnlyHint?: boolean };
    execute: (input: Record<string, unknown>) => Promise<{ content: { type: "text"; text: string }[]; isError?: boolean }>;
  }) => unknown;
  unregisterTool?: (name: string) => void;
};

async function callTool(name: string, args: Record<string, unknown>) {
  const res = await fetch("/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args ?? {} } }),
  });
  const data = await res.json();
  if (data.error) return { content: [{ type: "text" as const, text: data.error.message }], isError: true };
  return data.result;
}

export default function WebMCP() {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;
    const registered: string[] = [];
    for (const tool of AGENT_TOOLS) {
      try {
        mc.registerTool({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          annotations: { readOnlyHint: true },
          execute: (input) => callTool(tool.name, input),
        });
        registered.push(tool.name);
      } catch {
        // Already registered (e.g. after a fast refresh) or not supported.
      }
    }
    return () => registered.forEach((n) => mc.unregisterTool?.(n));
  }, []);
  return null;
}
