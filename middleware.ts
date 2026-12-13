import { NextResponse, type NextRequest } from "next/server";

// Agents that ask for "Accept: text/markdown" get the Markdown version of a page
// (app/md) instead of HTML. Browsers never send that header, so they are not affected.
// app/md marks these responses private, so a shared cache never stores the Markdown
// under the page's URL and hands it to a browser.
export function middleware(req: NextRequest) {
  const accept = req.headers.get("accept") ?? "";
  if (!accept.includes("text/markdown")) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = "/md" + (url.pathname === "/" ? "" : url.pathname);
  return NextResponse.rewrite(url);
}

// Only the pages that have a Markdown version (lib/agent-content.ts MARKDOWN_PAGES).
export const config = {
  matcher: ["/", "/about", "/what-we-do", "/events", "/partner", "/join", "/projects", "/faqs", "/support", "/governance", "/contact_us"],
};
