import { NextResponse, type NextRequest } from "next/server";
import { isMarkdownPath } from "@/lib/site-pages";

// Agents that ask for "Accept: text/markdown" get the Markdown version of a page
// (app/md) instead of HTML. Browsers never send that header, so they are not affected.
// app/md marks these responses private, so a shared cache never stores the Markdown
// under the page's URL and hands it to a browser.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (!isMarkdownPath(pathname) || !req.headers.get("accept")?.includes("text/markdown")) {
    return NextResponse.next();
  }
  const url = req.nextUrl.clone();
  url.pathname = pathname === "/" ? "/md" : `/md${pathname}`;
  return NextResponse.rewrite(url);
}

// Next.js needs a literal matcher here, so it cannot list the pages from
// lib/site-pages.ts. Instead it skips what is never a page (Next.js assets,
// API and Markdown routes, files with an extension) and the code above checks
// the page list.
export const config = {
  matcher: ["/((?!_next/|api/|md/|md$|mcp|.*\\.).*)"],
};
