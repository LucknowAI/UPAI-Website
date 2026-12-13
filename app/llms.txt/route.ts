import { llmsTxt } from "@/lib/agent-content";

// /llms.txt: a plain-text summary of the site for AI tools (https://llmstxt.org).
// Built from the same content files as the pages, so it never drifts from them.
export const dynamic = "force-static";
export const revalidate = 43200;

export function GET() {
  return new Response(llmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
