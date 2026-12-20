import { test, expect, type Page } from "@playwright/test";
import { SITE_PAGES } from "../lib/site-pages";

// Every page in the sitemap, on a phone and on a desktop: it loads, has one H1,
// its own social preview, no errors from our own code, no sideways scrolling,
// and alt text on every image.

const PAGES: string[] = SITE_PAGES.map((page) => page.path);

test("the sitemap lists exactly the pages these tests cover", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const listed = [...xml.matchAll(/<loc>https:\/\/upailabs\.org([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  expect(listed.sort()).toEqual([...PAGES].sort());
  expect(xml.match(/<lastmod>/g)?.length).toBe(PAGES.length);
});

function trackOwnErrors(page: Page, origin: string) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`exception: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const url = m.location().url;
    // Third-party widgets (Razorpay) are not ours to fix.
    if (url && !url.startsWith(origin)) return;
    errors.push(`console: ${m.text()}`);
  });
  page.on("response", (r) => {
    if (r.url().startsWith(origin) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
  });
  return errors;
}

for (const path of PAGES) {
  test(`page ${path}`, async ({ page, baseURL }) => {
    const errors = trackOwnErrors(page, new URL(baseURL!).origin);
    const res = await page.goto(path, { waitUntil: "load" });
    expect(res?.status()).toBe(200);

    await expect(page.locator("h1")).toHaveCount(1);

    const title = await page.title();
    expect(title).toMatch(/UPAI Labs/);
    const meta = (sel: string) => page.locator(sel).first().getAttribute("content");
    expect(await meta('meta[name="description"]')).toBeTruthy();
    // Each page shares with its own title and link, not the home page's.
    expect(await meta('meta[property="og:title"]')).toBe(title);
    const ogUrl = new URL((await meta('meta[property="og:url"]'))!);
    expect(ogUrl.pathname.replace(/\/$/, "") || "/").toBe(path);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname.replace(/\/$/, "") || "/").toBe(path);

    // No sideways scrolling.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "page scrolls sideways").toBeLessThanOrEqual(1);

    // Every image has alt text (empty alt is fine for decoration).
    const noAlt = await page.locator("img:not([alt])").count();
    expect(noAlt, "images without alt").toBe(0);

    // Scroll to the bottom so lazy images load and are checked too.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    // Wait for every image to finish (load or fail) rather than for "network idle",
    // which Playwright advises against. On failure this names the images still loading.
    const loading = () =>
      page.evaluate(() => [...document.images].filter((i) => !i.complete).map((i) => i.currentSrc || i.src));
    await expect.poll(loading, { message: "images still loading", timeout: 15_000 }).toEqual([]);
    const broken = await page.evaluate(() =>
      [...document.images].filter((i) => i.naturalWidth === 0).map((i) => i.currentSrc)
    );
    expect(broken, "images that failed to load").toEqual([]);
    expect(errors, "errors from our own code or files").toEqual([]);
  });
}

test("unknown pages return a real 404 that is not indexed", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("doesn't exist");
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});
