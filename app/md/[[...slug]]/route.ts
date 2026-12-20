// Markdown versions of the main pages, for AI agents.
// Reached as /index.md, /about.md, ... (rewrites in next.config.ts), or by asking
// for a page with "Accept: text/markdown" (middleware.ts).
import { pageMarkdown } from "@/lib/agent-content";
import { isMarkdownPath, SITE_URL } from "@/lib/site-pages";

// Rendered per request (it is cheap): the cache header depends on how it was asked for.
export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const path = "/" + (slug ?? []).join("/");
  if (!isMarkdownPath(path)) return new Response("Not found", { status: 404 });

  // A request for "Accept: text/markdown" may be on the same URL as the HTML page.
  // Mark it private so a shared cache never stores it and serves it to a browser.
  const negotiated = (req.headers.get("accept") ?? "").includes("text/markdown");
  return new Response(pageMarkdown(path), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": negotiated ? "private, max-age=3600" : "public, max-age=3600",
      Vary: "Accept",
      Link: `<${SITE_URL}${path === "/" ? "" : path}>; rel="canonical"`,
    },
  });
}
