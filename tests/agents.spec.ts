import { test, expect } from "@playwright/test";
import { MARKDOWN_PAGES, markdownUrl } from "../lib/site-pages";

// What AI agents and crawlers rely on. Runs once (desktop project only).
test.beforeEach(({ isMobile }) => test.skip(isMobile, "runs once, on desktop"));

test("robots.txt allows crawling and states Content Signals", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.headers()["content-type"]).toContain("text/plain");
  const body = await res.text();
  expect(body).toMatch(/^Content-Signal: .*search=yes/m);
  expect(body).toContain("Sitemap: https://upailabs.org/sitemap.xml");
});

test("llms.txt is served as text with links", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("text/plain");
  const body = await res.text();
  expect(body.startsWith("# UPAI Labs")).toBe(true);
  expect(body, "em dashes are not allowed in copy").not.toContain("\u2014");
});

test("Markdown versions: .md URLs and Accept negotiation", async ({ request }) => {
  const md = await request.get("/about.md");
  expect(md.headers()["content-type"]).toContain("text/markdown");
  const negotiated = await request.get("/", { headers: { Accept: "text/markdown" } });
  expect(negotiated.headers()["content-type"]).toContain("text/markdown");
  // Same URL as the HTML page: shared caches must not keep it.
  expect(negotiated.headers()["cache-control"]).toContain("private");
  const html = await request.get("/");
  expect(html.headers()["content-type"]).toContain("text/html");
  expect(html.headers()["link"]).toContain('rel="alternate"; type="text/markdown"');
});

test("MCP server answers initialize, tools/list and a tool call", async ({ request }) => {
  const rpc = (body: object) => request.post("/mcp", { data: { jsonrpc: "2.0", ...body } });
  const init = await (await rpc({ id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } })).json();
  expect(init.result.serverInfo.name).toBe("upailabs");
  const list = await (await rpc({ id: 2, method: "tools/list" })).json();
  expect(list.result.tools.map((t: { name: string }) => t.name)).toContain("list_events");
  const call = await (await rpc({ id: 3, method: "tools/call", params: { name: "get_organisation", arguments: {} } })).json();
  expect(call.result.content[0].text).toContain("UPAI Labs Foundation");
  const bad = await (await rpc({ id: 4, method: "tools/call", params: { name: "send_email" } })).json();
  expect(bad.error.code).toBe(-32602);
  const card = await request.get("/.well-known/mcp/server-card.json");
  expect((await card.json()).endpoint).toBe("https://upailabs.org/mcp");
});

test("home page structured data names the organisation", async ({ page }) => {
  await page.goto("/");
  const types = await page.locator('script[type="application/ld+json"]').evaluateAll((els) =>
    els.flatMap((e) => (JSON.parse(e.textContent || "{}")["@graph"] ?? []).flatMap((n: { "@type": string | string[] }) => n["@type"]))
  );
  expect(types).toEqual(expect.arrayContaining(["Organization", "NGO", "WebSite"]));
});

test("security headers are set", async ({ request }) => {
  const h = (await request.get("/")).headers();
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("SAMEORIGIN");
  expect(h["referrer-policy"]).toBeTruthy();
  expect(h["x-powered-by"]).toBeUndefined();
});

test("every page with a Markdown version serves it three ways", async ({ request }) => {
  for (const page of MARKDOWN_PAGES) {
    const md = await request.get(markdownUrl(page.path));
    expect(md.status(), markdownUrl(page.path)).toBe(200);
    expect(md.headers()["content-type"], markdownUrl(page.path)).toContain("text/markdown");

    const negotiated = await request.get(page.path, { headers: { Accept: "text/markdown" } });
    expect(negotiated.headers()["content-type"], `${page.path} with Accept: text/markdown`).toContain("text/markdown");
    expect(await negotiated.text()).toBe(await md.text());

    const html = await request.get(page.path);
    expect(html.headers()["content-type"], page.path).toContain("text/html");
    expect(html.headers()["link"], `${page.path} Link header`).toContain(`<${markdownUrl(page.path)}>; rel="alternate"`);
  }
});

test("pages without a Markdown version stay HTML-only", async ({ request }) => {
  for (const path of ["/research", "/privacy"]) {
    const res = await request.get(path, { headers: { Accept: "text/markdown" } });
    expect(res.headers()["content-type"], path).toContain("text/html");
  }
  expect((await request.get("/research.md")).status()).toBe(404);
});
